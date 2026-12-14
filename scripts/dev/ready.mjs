// Shared by the dev Playwright scripts: navigate and wait until the page is
// visually ready. Deliberately NOT `waitUntil: "networkidle"`: pages that
// stream large media (the Home hero / reel videos) never go network-idle.
// Waits for `load`, then web fonts and the eager images (lazy ones load on
// scroll), capped at `settle` ms so a slow asset can't hang the run.
export async function gotoReady(page, url, { timeout = 90_000, settle = 8_000 } = {}) {
  await page.goto(url, { waitUntil: "load", timeout });
  await page.evaluate(async (ms) => {
    const eager = [...document.images].filter((img) => img.loading !== "lazy" && !img.complete);
    await Promise.race([
      Promise.all([document.fonts.ready, ...eager.map((img) => img.decode().catch(() => {}))]),
      new Promise((resolve) => setTimeout(resolve, ms)),
    ]);
  }, settle);
}
