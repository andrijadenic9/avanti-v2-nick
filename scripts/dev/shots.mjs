// Dev-only visual check: scrolls a page to sections and screenshots them.
// Requires the dev server (`pnpm exec next dev --port 3124`) and local Chrome.
//
// Usage:
//   node scripts/dev/shots.mjs <path> <prefix> "<selector>[@offsetPx]"... [--theme <name>] [--w 390 --h 844] [--wait 1800] [--reduce] [--first-paint]
//
//   --theme   light | dark | glass | darkglass | all   (default: light)
//             glass = Light + Glass ON, darkglass = Dark + Glass ON.
//             `all` runs the four states in turn; files get a -<theme> suffix.
//   --first-paint  Blocks the JS bundles, so the shot shows server HTML plus
//             the inline theme script only — i.e. exactly the pre-hydration
//             first paint. Proves there is no theme flash. Also prints the
//             <html data-theme / data-glass> attributes.
// Example:
//   node scripts/dev/shots.mjs /platform pl "main@0" "#onboarding@0" --theme all --w 390 --h 844
// Output: .shots/<prefix>[-<theme>]-<selector>[-offset].png  (git-ignored). Console errors are printed at the end.
// Git Bash on Windows: run `export MSYS_NO_PATHCONV=1` first so "/platform" isn't rewritten to a path.
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright-core";
import { gotoReady } from "./ready.mjs";

const args = process.argv.slice(2);
const opt = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : fallback;
};
const valued = new Set(["--theme", "--w", "--h", "--wait"]);
const positional = args.filter((a, i) => !a.startsWith("--") && !valued.has(args[i - 1]));
const [path, prefix, ...targets] = positional;

/** The four appearance states = two independent switches. */
const APPEARANCES = {
  light: { theme: "light", glass: "off" },
  dark: { theme: "dark", glass: "off" },
  glass: { theme: "light", glass: "on" },
  darkglass: { theme: "dark", glass: "on" },
};

const BASE = process.env.BASE ?? "http://localhost:3124";
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = resolve(process.env.SHOTS_DIR ?? ".shots");
const width = Number(opt("--w", "1440"));
const height = Number(opt("--h", "900"));
const wait = Number(opt("--wait", "1800"));
const firstPaint = args.includes("--first-paint");
const themeArg = opt("--theme", "light");
const themes = themeArg === "all" ? Object.keys(APPEARANCES) : [themeArg];
for (const t of themes) {
  if (!APPEARANCES[t]) {
    console.error(`Unknown --theme "${t}". Use: ${Object.keys(APPEARANCES).join(" | ")} | all`);
    process.exit(1);
  }
}
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });

for (const themeName of themes) {
  const appearance = APPEARANCES[themeName];
  const tag = themeArg === "all" ? `${prefix}-${themeName}` : prefix;

  const ctx = await browser.newContext({
    viewport: { width, height },
    hasTouch: width < 700,
    isMobile: width < 700,
    reducedMotion: args.includes("--reduce") ? "reduce" : "no-preference",
  });
  await ctx.addInitScript(({ theme, glass }) => {
    localStorage.setItem("avanti-theme", theme);
    localStorage.setItem("avanti-glass", glass);
  }, appearance);

  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") errors.push(`[${m.type()}] ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));

  if (firstPaint) {
    // No bundles → no hydration: what the visitor sees before React boots.
    await page.route(/\/_next\/static\/chunks\/.*\.js/, (route) => route.abort());
    await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(400);
    const attrs = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      glass: document.documentElement.getAttribute("data-glass"),
    }));
    const ok = attrs.theme === appearance.theme && attrs.glass === appearance.glass;
    console.log(
      `${ok ? "✓" : "✖"} first paint [${themeName}] data-theme=${attrs.theme} data-glass=${attrs.glass}`,
    );
    const name = `${tag}-firstpaint`;
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log(`saved ${OUT}/${name}.png`);
    await ctx.close();
    continue;
  }

  await gotoReady(page, `${BASE}${path}`);
  await page.waitForTimeout(800);

  for (const target of targets) {
    const [selector, offsetRaw] = target.split("@");
    const offset = Number(offsetRaw ?? 0);
    const y = await page.evaluate(
      ({ selector, offset }) => {
        const el = document.querySelector(selector);
        return el ? el.getBoundingClientRect().top + window.scrollY + offset : null;
      },
      { selector, offset },
    );
    if (y === null) {
      console.log(`missing ${selector}`);
      continue;
    }
    // Glide there in steps so scroll-linked / in-view effects fire naturally.
    const current = await page.evaluate(() => window.scrollY);
    const steps = Math.max(1, Math.ceil(Math.abs(y - current) / 500));
    for (let s = 1; s <= steps; s += 1) {
      await page.evaluate((v) => window.scrollTo(0, v), current + ((y - current) * s) / steps);
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(wait);
    const name = `${tag}-${selector.replace(/[^a-z0-9]+/gi, "")}${offsetRaw ? `-${offsetRaw}` : ""}`;
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log(`saved ${OUT}/${name}.png`);
  }
  if (errors.length) console.log(`[${themeName}]\n${errors.join("\n")}`);
  await ctx.close();
}

await browser.close();
