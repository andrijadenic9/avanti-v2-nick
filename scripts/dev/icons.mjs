// Dev-only: regenerates the browser icons from the flat logo tile.
// Requires local Chrome (no dev server needed).
//
// Usage:
//   node scripts/dev/icons.mjs
//
// Source: src/app/icon.svg (the navbar tile: ink #1d1d1f with a white "A").
// Writes:
//   src/app/favicon.ico     16, 32 and 48 px, rounded tile with transparent
//                           corners, packed as PNG-in-ICO (every current browser).
//   src/app/apple-icon.png  180 x 180, the same tile but full-bleed square and
//                           opaque: iOS applies its own rounded mask.
// Each size is drawn by Chrome straight from the vector onto a <canvas> at its
// exact pixel size, so the edges are as crisp as a browser favicon can be.
// Run it again whenever icon.svg changes. Colors come from icon.svg only.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright-core";

const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const APP = resolve("src/app");
const FAVICON_SIZES = [16, 32, 48];
const APPLE_SIZE = 180;

const tile = readFileSync(resolve(APP, "icon.svg"), "utf8");
// Apple touch icon: drop the corner radius from the tile's <rect>.
const square = tile.replace(/(<rect\b[^>]*?)\s+rx="[^"]*"/, "$1");
if (square === tile) throw new Error("icon.svg: no <rect rx> found to square off");

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage();

/** Rasterizes an SVG string at size x size and returns PNG bytes. */
async function rasterize(svg, size) {
  const base64 = await page.evaluate(
    async ({ svg, size }) => {
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      canvas.getContext("2d").drawImage(img, 0, 0, size, size);
      return canvas.toDataURL("image/png").split(",")[1];
    },
    { svg, size },
  );
  return Buffer.from(base64, "base64");
}

/** Packs PNGs into one .ico: a 6-byte header, a 16-byte entry per image, then the data. */
function packIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette colors
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
}

const favicons = [];
for (const size of FAVICON_SIZES) favicons.push({ size, png: await rasterize(tile, size) });
const ico = packIco(favicons);
writeFileSync(resolve(APP, "favicon.ico"), ico);
console.log(`saved src/app/favicon.ico (${FAVICON_SIZES.join(", ")} px, ${ico.length} bytes)`);

const apple = await rasterize(square, APPLE_SIZE);
writeFileSync(resolve(APP, "apple-icon.png"), apple);
console.log(`saved src/app/apple-icon.png (${APPLE_SIZE} px, ${apple.length} bytes)`);

await browser.close();
