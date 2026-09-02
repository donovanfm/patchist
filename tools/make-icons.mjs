// make-icons.mjs — rasterises tools/icon.svg into the PNG sizes the web
// manifest and iOS home screen need (docs/icons/). Uses headless Chrome
// because nothing in the Python/Node toolchain here rasterises SVG; run
// unsandboxed, no network involved.
//
//   node tools/make-icons.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = join(REPO, "docs", "icons");
mkdirSync(OUT, { recursive: true });

const svg = readFileSync(join(REPO, "tools", "icon.svg"), "utf8");
const SIZES = [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
try {
  const page = await browser.newPage();
  for (const [name, size] of SIZES) {
    await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
    // iOS squares off its own corners, so the touch icon gets a solid ground.
    const body = name.startsWith("apple") ? svg.replace('rx="112"', 'rx="0"') : svg;
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${body.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body></html>`);
    const png = await page.screenshot({ type: "png", omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
    writeFileSync(join(OUT, name), png);
    console.log("wrote", name);
  }
} finally {
  await browser.close();
}
