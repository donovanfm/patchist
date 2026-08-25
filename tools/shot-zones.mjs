// shot-zones.mjs — panel tap-zone calibration aid. Renders an image with
// percent-based zone rectangles (the same overlay math as the app's Panel
// component) and screenshots the result, so zone coordinates can be tuned
// by eye before they go into PANELS in patchist-code.jsx.
//
// Usage:  node tools/shot-zones.mjs <zones.json> <image> <out.png>
//   zones.json: [{"id","label","x","y","w","h"}, ...]  (percent units)
//
// Note: headless Chrome cannot run inside the Bash sandbox (it needs Mach
// services the sandbox blocks) — run this unsandboxed, per the shot-*
// allowlist convention. Local files ONLY — never point this at external URLs.

import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, extname } from "node:path";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");

const [zonesPath, imagePath, outPath] = process.argv.slice(2);
if (!zonesPath || !imagePath || !outPath) {
  console.error("usage: node tools/shot-zones.mjs <zones.json> <image> <out.png>");
  process.exit(1);
}

const CHROME_CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
];
const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("No system Chrome/Chromium found.");
  process.exit(1);
}

const zones = JSON.parse(readFileSync(zonesPath, "utf-8"));
const mime = extname(imagePath) === ".png" ? "image/png" : "image/jpeg";
const imgB64 = readFileSync(resolve(imagePath)).toString("base64");

const html = `<!doctype html><meta charset="utf-8">
<body style="margin:0;background:#0B0E12">
<div id="wrap" style="position:relative;width:900px">
<img src="data:${mime};base64,${imgB64}" style="width:100%;display:block">
${zones
  .map(
    (z) => `<div style="position:absolute;left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%;
      border:2px solid #45D6BE;border-radius:6px;background:rgba(69,214,190,0.14)">
      <span style="position:absolute;top:2px;left:2px;font:10px monospace;color:#45D6BE;
        background:rgba(0,0,0,0.65);padding:1px 4px;border-radius:3px">${z.label || z.id}</span></div>`
  )
  .join("")}
</div></body>`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: "new" });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 940, height: 800 });
  await page.setContent(html, { waitUntil: "networkidle0" });
  const wrap = await page.$("#wrap");
  await wrap.screenshot({ path: outPath });
  console.log("wrote", outPath, `(${zones.length} zones)`);
} finally {
  await browser.close();
}
