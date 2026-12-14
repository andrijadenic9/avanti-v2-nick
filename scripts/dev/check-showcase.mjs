// Dev-only regression check: Home Showcase (Section 5) tab auto-advance.
// Requires a running dev server and local Chrome. Exits 1 if any scenario fails.
//
// Usage:
//   BASE=http://localhost:3000 node scripts/dev/check-showcase.mjs
//
// Guards the "progress bar stalls / shows empty on tab switch" bugs. The timer
// is one rAF loop painting whichever bar is mounted, so every newly mounted bar
// must grow 0 → 1 over the 6s dwell (on auto-advance and on clicks alike). It
// keeps running while the pointer rests over the section and while the page
// scrolls (even off-screen). Only keyboard :focus-visible inside the tablist,
// a hidden browser tab and reduced motion hold it; mouse-click focus and a
// window refocus never do. Any tab click restarts the dwell at 0. Below lg
// (no visible bar) the tabs intentionally don't auto-advance.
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
async function open(width = 1440, height = 900, extra = {}) {
  const mobile = width < 700;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile, ...extra });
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

/**
 * Active tab index + the mounted dwell bar's computed scaleX (1 for
 * `transform: none`). With `mark`, `fresh` is true the first time a given bar
 * NODE is marked, so a caller can prove a switch mounted a new bar and that
 * this new node moves.
 */
function state(page, mark = false) {
  return page.evaluate((mark) => {
    const tabs = [...document.getElementById("showcase-title").closest("section").querySelectorAll("[role=tab]")];
    const index = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    const bar = tabs[index]?.querySelector(":scope > span[aria-hidden='true'] > span");
    let scale = null;
    let fresh = false;
    if (bar) {
      const t = getComputedStyle(bar).transform;
      scale = t === "none" ? 1 : Number(t.match(/matrix\(([^,]+)/)?.[1] ?? NaN);
      if (mark) {
        const seen = (window.__showcaseBars ??= new WeakSet());
        fresh = !seen.has(bar);
        seen.add(bar);
      }
    }
    return { index, scale, fresh };
  }, mark);
}

/** Waits until tab `index` is active, or throws after `max` ms. */
async function waitActive(page, index, max) {
  const t0 = Date.now();
  while (Date.now() - t0 < max) {
    if ((await state(page)).index === index) return;
    await page.waitForTimeout(50);
  }
  throw new Error(`tab ${index} never became active`);
}

/**
 * Samples the bar every `every` ms for `ms` and returns the dwell progress
 * covered, in dwells: each advance adds 1, so wraps don't hide a stall.
 */
async function measure(page, ms, every = 200, during) {
  let prev = await state(page);
  let covered = 0;
  const t0 = Date.now();
  let i = 0;
  while (Date.now() - t0 < ms) {
    if (during) await during(i);
    i += 1;
    await page.waitForTimeout(every);
    const next = await state(page);
    covered += next.index !== prev.index ? 1 - prev.scale + next.scale : next.scale - prev.scale;
    prev = next;
  }
  return { covered, expected: (Date.now() - t0) / DWELL };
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

await scenario("2 click a tab → bar resets → advances with the pointer still on it", async (page) => {
  await park(page);
  await page.waitForTimeout(2500);
  await tab(page, 2).click();
  const s = await state(page);
  expect(s.index === 2, `clicked tab 2, active is ${s.index}`);
  expect(s.scale < 0.1, `bar should reset on click, got ${s.scale}`);
  const t = await waitAdvance(page, 2, DWELL + 1500);
  expect(t !== null, "stalled after click with the pointer resting on the tab");
  expect(t > DWELL - 1000, `advanced too early (${t}ms)`);
  return `advanced ${t}ms after the click`;
});

await scenario("3 re-click the active tab restarts the dwell", async (page) => {
  await park(page);
  await page.waitForTimeout(3000);
  const before = await state(page);
  expect(before.scale > 0.3, `bar should be mid-way, got ${before.scale}`);
  await tab(page, before.index).click();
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

/** Asserts the newly mounted bar of tab `index` grows past 0.1 and then 0.8. */
async function growsFresh(page, index) {
  const a = await state(page, true);
  expect(a.index === index && a.fresh, `tab ${index} should show a newly mounted bar (${JSON.stringify(a)})`);
  expect(a.scale < 0.1, `tab ${index} bar should start near 0, got ${a.scale}`);
  await page.waitForTimeout(1200);
  const b = await state(page);
  expect(b.index === index && b.scale > 0.1, `tab ${index} bar stalled early (${b.scale})`);
  await page.waitForTimeout(3800);
  const c = await state(page);
  expect(c.index === index && c.scale > 0.8, `tab ${index} bar did not reach 0.8 (${c.scale})`);
  return `${index}: ${a.scale.toFixed(2)}→${b.scale.toFixed(2)}→${c.scale.toFixed(2)}`;
}

await scenario("6a consecutive AUTO switches: tabs 0, 1, 2 each grow a new bar >0.1 → >0.8", async (page) => {
  await park(page);
  await tab(page, 0).click(); // clean start on tab 0
  await park(page);
  const log = [];
  for (const i of [0, 1, 2]) {
    if (i > 0) await waitActive(page, i, DWELL + 1500);
    log.push(await growsFresh(page, i));
  }
  return log.join(", ");
});

await scenario("6b consecutive CLICK switches late in the dwell: 1, 2, 0 each grow a new bar", async (page) => {
  const log = [];
  for (const i of [1, 2, 0]) {
    await tab(page, i).click(); // after the first, clicked at ~0.85 of the previous bar
    log.push(await growsFresh(page, i));
  }
  return log.join(", ");
});

await scenario("6c pointer resting over the section keeps advancing", async (page) => {
  await page.mouse.move(INSIDE.x, INSIDE.y, { steps: 4 });
  const { covered, expected } = await measure(page, 7000);
  expect(covered > expected * 0.85 && covered < expected * 1.15, `progress ${covered.toFixed(2)} vs ${expected.toFixed(2)} dwells while hovered`);
  return `covered ${covered.toFixed(2)} of ${expected.toFixed(2)} dwells with the pointer on the stage`;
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

await scenario("8a keeps advancing while wheel-scrolling over the section", async (page) => {
  await page.mouse.move(INSIDE.x, INSIDE.y, { steps: 4 });
  // Lenis-driven wheel scroll, down then back up, every sample.
  const { covered, expected } = await measure(page, 7000, 200, (i) =>
    page.mouse.wheel(0, i % 10 < 5 ? 160 : -160),
  );
  expect(covered > expected * 0.85 && covered < expected * 1.15, `progress ${covered.toFixed(2)} vs ${expected.toFixed(2)} dwells while scrolling`);
  return `covered ${covered.toFixed(2)} of ${expected.toFixed(2)} dwells while scrolling`;
});

await scenario("8b keeps running off-screen: scroll away 3s and back", async (page) => {
  await park(page);
  await page.waitForTimeout(1000);
  const a = await state(page);
  const y = await page.evaluate(() => window.scrollY);
  const t0 = Date.now();
  await page.evaluate((v) => window.scrollTo(0, v - 2200), y);
  await page.waitForTimeout(3000);
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(300);
  const b = await state(page);
  const covered = b.index !== a.index ? 1 - a.scale + b.scale : b.scale - a.scale;
  const expected = (Date.now() - t0) / DWELL;
  expect(Math.abs(covered - expected) < 0.15, `off-screen progress ${covered.toFixed(2)} vs ${expected.toFixed(2)} dwells`);
  return `${a.scale.toFixed(2)} → ${b.scale.toFixed(2)} (tab ${a.index}→${b.index}) over ${(Date.now() - t0) / 1000}s away`;
});

await scenario("8c hidden browser tab pauses, visible again resumes", async (page) => {
  await park(page);
  await page.waitForTimeout(1500);
  const setHidden = (hidden) =>
    page.evaluate((h) => {
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (h ? "hidden" : "visible") });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
  await setHidden(true);
  await page.waitForTimeout(100);
  const a = await state(page);
  await page.waitForTimeout(7000);
  const b = await state(page);
  expect(a.index === b.index, "advanced while the page was hidden");
  expect(Math.abs(b.scale - a.scale) < 0.02, `bar moved while hidden (${a.scale} → ${b.scale})`);
  await setHidden(false);
  const t = await waitAdvance(page, b.index, (1 - b.scale) * DWELL + 1500);
  expect(t !== null, "did not resume after the page became visible");
  return `held ${a.scale.toFixed(2)} for 7s, advanced ${t}ms after visible`;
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

await scenario(
  "11 reduced motion: no bar, no auto-advance, no errors",
  async (page) => {
    const a = await state(page);
    expect(a.scale === null, `no dwell bar expected under reduced motion (got ${a.scale})`);
    await page.waitForTimeout(7500);
    const b = await state(page);
    expect(a.index === b.index, "auto-advanced under reduced motion");
    return `stayed on tab ${b.index}`;
  },
  [1440, 900, { reducedMotion: "reduce" }],
);

await browser.close();
const failed = results.filter((ok) => !ok).length;
console.log(failed ? `\n${failed} of ${results.length} scenarios failed` : `\nAll ${results.length} scenarios passed`);
process.exit(failed ? 1 : 0);
