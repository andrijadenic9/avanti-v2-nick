// Dev-only regression check: Home Showcase (Section 5) tab auto-advance.
// Requires a running dev server and local Chrome. Exits 1 if any scenario fails.
//
// Usage:
//   BASE=http://localhost:3000 node scripts/dev/check-showcase.mjs
//
// Guards the "progress bar freezes and never resumes" bug: mouse-click focus
// or a window refocus must never pause the timer; hover, keyboard focus and
// off-screen must pause it and always resume; any tab click restarts the
// 6s dwell. Below lg (no visible bar) the tabs intentionally don't auto-advance.
import { chromium } from "playwright-core";
import { gotoReady } from "./ready.mjs";

const BASE = process.env.BASE ?? "http://localhost:3124";
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const DWELL = 6000;
/** Pointer parking spot: over the section above Showcase (its top sits at y = 200). */
const PARK = { x: 720, y: 100 };
/** A point inside the Showcase stage. */
const INSIDE = { x: 900, y: 560 };

const browser = await chromium.launch({ executablePath: CHROME });
const results = [];

/** Fresh page with the Showcase section scrolled so its top sits at y = 200. */
async function open(width = 1440, height = 900) {
  const mobile = width < 700;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await gotoReady(page, `${BASE}/`);
  await place(page);
  return { ctx, page, errors };
}

async function place(page) {
  const y = await page.evaluate(
    () => document.getElementById("showcase-title").closest("section").getBoundingClientRect().top + window.scrollY,
  );
  await page.evaluate((v) => window.scrollTo(0, v), y - 200);
  await page.waitForTimeout(600);
}

/** Active tab index + the dwell bar's scaleX (1 when motion writes `transform: none`). */
function state(page) {
  return page.evaluate(() => {
    const tabs = [...document.getElementById("showcase-title").closest("section").querySelectorAll("[role=tab]")];
    const index = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    const bar = tabs[index]?.querySelector(":scope > span[aria-hidden='true'] > span");
    let scale = null;
    if (bar) {
      const t = getComputedStyle(bar).transform;
      scale = t === "none" ? 1 : Number(t.match(/matrix\(([^,]+)/)?.[1] ?? NaN);
    }
    return { index, scale };
  });
}

/** Resolves with ms until the active tab differs from `from`, or null after `max` ms. */
async function waitAdvance(page, from, max) {
  const t0 = Date.now();
  while (Date.now() - t0 < max) {
    if ((await state(page)).index !== from) return Date.now() - t0;
    await page.waitForTimeout(100);
  }
  return null;
}

const tab = (page, i) => page.locator("section:has(#showcase-title) [role=tab]").nth(i);
const park = (page) => page.mouse.move(PARK.x, PARK.y, { steps: 4 });

async function scenario(name, fn, size) {
  const { ctx, page, errors } = await open(...(size ?? []));
  let detail = "";
  let ok = false;
  try {
    detail = await fn(page);
    ok = true;
  } catch (e) {
    detail = e instanceof Error ? e.message : String(e);
  }
  if (errors.length) {
    ok = false;
    detail += ` | console errors: ${errors.join(" / ")}`;
  }
  results.push(ok);
  console.log(`${ok ? "✓" : "✖"} ${name}${detail ? ` — ${detail}` : ""}`);
  await ctx.close();
}

function expect(cond, msg) {
  if (!cond) throw new Error(msg);
}

await scenario("1 idle soak: advances twice, ~6s each, bar fills", async (page) => {
  await park(page);
  const s0 = await state(page);
  const first = await waitAdvance(page, s0.index, DWELL + 1500);
  expect(first !== null, "first auto-advance never happened");
  const s1 = await state(page);
  await page.waitForTimeout(3000);
  const mid = (await state(page)).scale;
  expect(mid > 0.35 && mid < 0.65, `bar at ~3s should be ~0.5, got ${mid}`);
  const second = await waitAdvance(page, s1.index, DWELL);
  expect(second !== null, "second auto-advance never happened");
  const cycle = 3000 + second;
  expect(cycle > DWELL - 800 && cycle < DWELL + 1200, `cycle took ${cycle}ms`);
  return `cycle ${cycle}ms, bar@3s ${mid.toFixed(2)}`;
});

await scenario("2 click a tab → bar resets → move away → advances", async (page) => {
  await park(page);
  await page.waitForTimeout(2500);
  await tab(page, 2).click();
  const s = await state(page);
  expect(s.index === 2, `clicked tab 2, active is ${s.index}`);
  expect(s.scale < 0.1, `bar should reset on click, got ${s.scale}`);
  await park(page);
  const t = await waitAdvance(page, 2, DWELL + 1500);
  expect(t !== null, "stalled after click + mouse away");
  expect(t > DWELL - 1000, `advanced too early (${t}ms)`);
  return `advanced ${t}ms after leaving`;
});

await scenario("3 re-click the active tab restarts the dwell", async (page) => {
  await park(page);
  await page.waitForTimeout(3000);
  const before = await state(page);
  expect(before.scale > 0.3, `bar should be mid-way, got ${before.scale}`);
  await tab(page, before.index).click();
  await park(page);
  const after = await state(page);
  expect(after.index === before.index && after.scale < 0.1, `re-click should reset (scale ${after.scale})`);
  await page.waitForTimeout(4500);
  expect((await state(page)).index === before.index, "advanced before a full dwell after re-click");
  const t = await waitAdvance(page, before.index, 3000);
  expect(t !== null, "stalled after re-click");
  return `bar ${before.scale.toFixed(2)} → ${after.scale.toFixed(2)}, advanced ~${4500 + t}ms after`;
});

await scenario("4 click + leave + window refocus (the reported freeze)", async (page) => {
  await tab(page, 1).click();
  await park(page);
  await page.waitForTimeout(500);
  // Alt-tab / browser-tab switch: the browser re-fires focus on the still-focused element.
  const role = await page.evaluate(() => {
    const el = document.activeElement;
    el.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    window.dispatchEvent(new Event("blur"));
    window.dispatchEvent(new Event("focus"));
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    el.dispatchEvent(new FocusEvent("focus"));
    return el.getAttribute("role");
  });
  expect(role === "tab", `focus should still be on the clicked tab (got ${role})`);
  const t = await waitAdvance(page, 1, DWELL + 1500);
  expect(t !== null, "froze after window refocus");
  return `advanced ${t}ms after refocus`;
});

await scenario("5 rapid hover in/out ×10, then leave", async (page) => {
  for (let i = 0; i < 10; i += 1) {
    await page.mouse.move(INSIDE.x, INSIDE.y);
    await page.mouse.move(PARK.x, PARK.y);
  }
  const s = await state(page);
  const t = await waitAdvance(page, s.index, DWELL + 1500);
  expect(t !== null, "stalled after rapid hovering");
  return `advanced ${t}ms after`;
});

await scenario("6 hover pauses (no advance, bar frozen), leave resumes", async (page) => {
  await park(page);
  await page.waitForTimeout(1500);
  await page.mouse.move(INSIDE.x, INSIDE.y, { steps: 4 });
  await page.waitForTimeout(200);
  const a = await state(page);
  await page.waitForTimeout(7000);
  const b = await state(page);
  expect(a.index === b.index, "advanced while hovered");
  expect(Math.abs(a.scale - b.scale) < 0.02, `bar moved while hovered (${a.scale} → ${b.scale})`);
  await park(page);
  const t = await waitAdvance(page, b.index, DWELL + 1500);
  expect(t !== null, "did not resume after hover");
  return `held at ${a.scale.toFixed(2)} for 7s, resumed → advanced ${t}ms after leaving`;
});

await scenario("7 keyboard focus pauses, focus leaving resumes", async (page) => {
  await park(page);
  // Keyboard path: focus the last control before the tablist, then Tab into it.
  await page.evaluate(() => {
    const links = [...document.getElementById("benefits-title").closest("section").querySelectorAll("a")];
    links.at(-1)?.focus({ preventScroll: true });
  });
  await page.keyboard.press("Tab");
  const focus = await page.evaluate(() => ({
    role: document.activeElement?.getAttribute("role"),
    visible: document.activeElement?.matches(":focus-visible"),
  }));
  expect(focus.role === "tab" && focus.visible, `expected keyboard focus on a tab, got ${JSON.stringify(focus)}`);
  const a = await state(page);
  await page.waitForTimeout(7000);
  expect((await state(page)).index === a.index, "advanced while a tab had keyboard focus");
  await page.mouse.click(PARK.x, PARK.y); // click outside the section → focus leaves
  const t = await waitAdvance(page, a.index, DWELL + 1500);
  expect(t !== null, "did not resume after keyboard focus left");
  return `held 7s with :focus-visible, advanced ${t}ms after focus left`;
});

await scenario("8 off-screen mid-cycle pauses, scrolling back resumes", async (page) => {
  await park(page);
  await page.waitForTimeout(3000);
  const a = await state(page);
  const y = await page.evaluate(() => window.scrollY);
  await page.evaluate((v) => window.scrollTo(0, v - 2200), y);
  await page.waitForTimeout(3000);
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(300);
  const b = await state(page);
  expect(b.index === a.index, "advanced while off-screen");
  expect(Math.abs(b.scale - a.scale) < 0.12, `bar should hold while off-screen (${a.scale} → ${b.scale})`);
  const t = await waitAdvance(page, b.index, (1 - b.scale) * DWELL + 1500);
  expect(t !== null, "did not resume after scrolling back");
  return `held ${a.scale.toFixed(2)} → ${b.scale.toFixed(2)}, advanced ${t}ms after return`;
});

await scenario("9 resize below lg and back resumes", async (page) => {
  await park(page);
  await page.waitForTimeout(1500);
  await page.setViewportSize({ width: 900, height: 900 });
  await page.waitForTimeout(2000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await place(page);
  await park(page);
  const s = await state(page);
  const t = await waitAdvance(page, s.index, DWELL + 1500);
  expect(t !== null, "did not resume after resizing back to desktop");
  return `advanced ${t}ms after returning to 1440`;
});

await scenario(
  "10 phone (390px): no auto-advance, no errors",
  async (page) => {
    const a = await state(page);
    await page.waitForTimeout(7500);
    const b = await state(page);
    expect(a.index === b.index, "auto-advanced below lg");
    return `stayed on tab ${b.index}`;
  },
  [390, 844],
);

await browser.close();
const failed = results.filter((ok) => !ok).length;
console.log(failed ? `\n${failed} of ${results.length} scenarios failed` : `\nAll ${results.length} scenarios passed`);
process.exit(failed ? 1 : 0);
