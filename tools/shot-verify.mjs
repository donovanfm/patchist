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

// Static-serve the whole docs/ tree: the build now splits panel images,
// fonts, icons, the manifest and the service worker into separate files,
// and a 404 on any of them is exactly what this test should catch.
const DOCS = join(REPO, "docs");
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".png": "image/png", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(DOCS, path === "/" ? "index.html" : path);
  if (!file.startsWith(DOCS) || !existsSync(file)) { res.writeHead(404); res.end("not found"); return; }
  const ext = file.slice(file.lastIndexOf("."));
  res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
  res.end(readFileSync(file));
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
  page.on("request", (req) => {
    if (!req.url().startsWith(`http://127.0.0.1:${port}/`)) problems.push(`external request: ${req.url()}`);
  });

  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector("#root :first-child", { timeout: 10_000 });

  const bodyText = await page.evaluate(() => document.body.innerText);
  const found = DEVICE_NAMES.filter((n) => bodyText.includes(n));
  const missing = DEVICE_NAMES.filter((n) => !bodyText.includes(n));
  console.log(`devices rendered: ${found.length}/${DEVICE_NAMES.length}`);
  if (missing.length) problems.push(`missing devices: ${missing.join(", ")}`);

  // Every URL the service worker precaches must exist (panel images, fonts,
  // icons, manifest) — a stale hash or a missing file would break offline.
  const swSrc = readFileSync(join(DOCS, "sw.js"), "utf8");
  const precache = JSON.parse(swSrc.match(/const PRECACHE = (\[[\s\S]*?\]);/)[1]);
  const statuses = await page.evaluate(async (urls) => {
    const out = [];
    for (const u of urls) { const r = await fetch(u, { cache: "no-store" }); out.push([u, r.status]); }
    return out;
  }, precache);
  const bad = statuses.filter(([, s]) => s !== 200);
  console.log(`precache URLs reachable: ${statuses.length - bad.length}/${statuses.length}`);
  for (const [u, s] of bad) problems.push(`precache ${u} → HTTP ${s}`);

  const swState = await page.evaluate(() => Promise.race([
    navigator.serviceWorker.ready.then((r) => (r.active ? "active" : "registered")),
    new Promise((r) => setTimeout(() => r("timeout"), 8000)),
  ]));
  console.log(`service worker: ${swState}`);
  if (swState === "timeout") problems.push("service worker did not become ready");

  // Fonts must resolve from our own origin now — no external requests at all.
  const fontsLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight}`);
  });
  console.log(`fonts loaded: ${fontsLoaded.join(", ") || "none"}`);
  if (!fontsLoaded.some((f) => f.startsWith("Space Grotesk"))) problems.push("Space Grotesk did not load from docs/fonts");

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
