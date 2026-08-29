// shot-verify.mjs — smoke-verifies the built docs/index.html: serves docs/
// on a random localhost port, loads it in headless system Chrome via
// puppeteer-core (no bundled browser download), and fails unless all core
// device names render on the home screen with zero console errors or page
// errors. Also drops a screenshot in build/verify-home.png for eyeballing.
//
// Run AFTER a build:  python3 build.py && node tools/shot-verify.mjs
//
// Note: headless Chrome cannot run inside the Bash sandbox (it needs Mach
// services the sandbox blocks) — run this unsandboxed, per the shot-*
// allowlist convention. Localhost ONLY — never point this at external URLs.

import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = join(REPO, "docs", "index.html");

const CHROME_CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
];
const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("No system Chrome/Chromium found. Install Chrome or edit CHROME_CANDIDATES.");
  process.exit(1);
}
if (!existsSync(INDEX)) {
  console.error("docs/index.html missing — run `python3 build.py` first.");
  process.exit(1);
}

const DEVICE_NAMES = [
  "Moog Matriarch", "Make Noise Maths", "Hologram Microcosm", "Moog Mother-32",
  "Moog DFAM", "Moog Subharmonicon", "Moog Labyrinth", "MI Marbles",
  "MI Plaits", "MI Beads", "MI Rings", "MI Elements", "Make Noise Mimeophon",
  "Make Noise Morphagene", "Make Noise Strega", "Make Noise René",
  "Make Noise DPO", "MI Stages", "Make Noise QPAS", "Make Noise Erbe-Verb",
  "Make Noise Tempi", "MI Tides", "Make Noise Echophon", "The Utilities Row",
  "Make Noise Wogglebug", "MI Warps", "Make Noise XPO",
  "4ms Ensemble Oscillator", "4ms Spherical Wavetable Navigator",
  "Death By Audio Rooms", "Hologram Chroma Console", "Chase Bliss Mood MkII",
  "Chase Bliss Bad Mood", "Chase Bliss Lost + Found", "Chase Bliss Reverse Mode C",
  "OP-1 Field", "OP-Z", "Dirtywave M8",
];

const html = readFileSync(INDEX);
const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const browser = await puppeteer.launch({ executablePath: chrome, headless: "new" });
const problems = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932 });
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push(`console error: ${msg.text()}`);
  });
  page.on("pageerror", (err) => problems.push(`page error: ${err.message}`));
  page.on("requestfailed", (req) => problems.push(`request failed: ${req.url()}`));

  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector("#root :first-child", { timeout: 10_000 });

  const bodyText = await page.evaluate(() => document.body.innerText);
  const found = DEVICE_NAMES.filter((n) => bodyText.includes(n));
  const missing = DEVICE_NAMES.filter((n) => !bodyText.includes(n));
  console.log(`devices rendered: ${found.length}/${DEVICE_NAMES.length}`);
  if (missing.length) problems.push(`missing devices: ${missing.join(", ")}`);

  await page.screenshot({ path: join(REPO, "build", "verify-home.png"), fullPage: true });
} finally {
  await browser.close();
  server.close();
}

if (problems.length) {
  console.error("FAIL:");
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}
console.log(`PASS: ${DEVICE_NAMES.length}/${DEVICE_NAMES.length} devices, no console/page errors`);
