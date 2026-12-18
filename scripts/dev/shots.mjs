// Dev-only visual check: screenshots a page, either at given sections or whole.
// Requires the dev server (`pnpm dev`, port 3000) and local Chrome.
//
// Usage:
//   node scripts/dev/shots.mjs <path> <prefix> ["<selector>[@offsetPx]"...] [--full] [--theme <name>]
//        [--w 390 --h 844] [--wait 900] [--reduce] [--first-paint]
//
//   --theme   light | dark | all | none   (default: light)
//             `all` runs Light and Dark in turn; files get a -<theme> suffix.
//             `none` stores nothing, i.e. a first visit (expects Light).
//   --full    Scrolls through the whole page (so scroll reveals fire), then
//             saves one full-page screenshot: <prefix>[-<theme>]-full.png
//   --first-paint  Blocks the JS bundles, so the shot shows server HTML plus
//             the inline theme script only, i.e. exactly the pre-hydration
//             first paint. Proves there is no theme flash. Also prints the
//             <html data-theme> attribute.
// Examples:
//   node scripts/dev/shots.mjs / home --full --theme all
//   node scripts/dev/shots.mjs /features ft --full --theme all --w 390 --h 844
//   node scripts/dev/shots.mjs / first --first-paint --theme none
// Output: .shots/<name>.png (git-ignored). Console errors are printed at the end.
// Git Bash on Windows: run `export MSYS_NO_PATHCONV=1` first so "/features" isn't rewritten to a path.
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

/** Stored theme per run (`null` = nothing stored, a first visit). */
const APPEARANCES = { light: "light", dark: "dark", none: null };
const STORAGE_KEY = "avanti-hub-theme";

const BASE = process.env.BASE ?? "http://localhost:3000";
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = resolve(process.env.SHOTS_DIR ?? ".shots");
const width = Number(opt("--w", "1440"));
const height = Number(opt("--h", "900"));
const wait = Number(opt("--wait", "900"));
const full = args.includes("--full");
const firstPaint = args.includes("--first-paint");
const themeArg = opt("--theme", "light");
const themes = themeArg === "all" ? ["light", "dark"] : [themeArg];
for (const t of themes) {
  if (!(t in APPEARANCES)) {
    console.error(`Unknown --theme "${t}". Use: light | dark | all | none`);
    process.exit(1);
  }
}
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });

for (const themeName of themes) {
  const stored = APPEARANCES[themeName];
  const tag = themeArg === "all" ? `${prefix}-${themeName}` : prefix;

  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    hasTouch: width < 700,
    isMobile: width < 700,
    reducedMotion: args.includes("--reduce") ? "reduce" : "no-preference",
  });
  await ctx.addInitScript(
    ({ key, value }) => {
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    },
    { key: STORAGE_KEY, value: stored },
  );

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
    const theme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    const expected = stored ?? "light";
    console.log(
      `${theme === expected ? "✓" : "✖"} first paint [${themeName}] data-theme=${theme} (expected ${expected})`,
    );
    const name = `${tag}-firstpaint`;
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log(`saved ${OUT}/${name}.png`);
    await ctx.close();
    continue;
  }

  await gotoReady(page, `${BASE}${path}`);
  await page.waitForTimeout(500);

  const glide = async (y) => {
    const current = await page.evaluate(() => window.scrollY);
    const steps = Math.max(1, Math.ceil(Math.abs(y - current) / 400));
    for (let s = 1; s <= steps; s += 1) {
      await page.evaluate(
        (v) => window.scrollTo({ top: v, behavior: "instant" }),
        current + ((y - current) * s) / steps,
      );
      await page.waitForTimeout(60);
    }
  };

  if (full) {
    // Fire every scroll reveal, then return to the top for one tall shot.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    await glide(total);
    await page.waitForTimeout(wait);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(300);
    const name = `${tag}-full`;
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    console.log(`saved ${OUT}/${name}.png`);
  }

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
    await glide(y);
    await page.waitForTimeout(wait);
    const name = `${tag}-${selector.replace(/[^a-z0-9]+/gi, "")}${offsetRaw ? `-${offsetRaw}` : ""}`;
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log(`saved ${OUT}/${name}.png`);
  }
  if (errors.length) console.log(`[${themeName}]\n${errors.join("\n")}`);
  await ctx.close();
}

await browser.close();
