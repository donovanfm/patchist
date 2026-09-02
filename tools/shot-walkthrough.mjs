// shot-walkthrough.mjs — verifies the single-device Walkthrough mode:
// selecting exactly one device in the Mastery list shows BOTH pills
// (Focus mix + Walkthrough — N questions); selecting two hides the
// walkthrough pill; clicking Walkthrough starts a session. Unsandboxed
// (headless Chrome), localhost only.

import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(CHROME)) { console.error("no chrome"); process.exit(1); }

const html = readFileSync(join(REPO, "docs", "index.html"));
const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const fails = [];
const ok = (cond, label) => { console.log((cond ? "PASS " : "FAIL ") + label); if (!cond) fails.push(label); };

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932 });
  page.on("pageerror", (e) => fails.push("pageerror: " + e.message));
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
  await page.waitForSelector("#root :first-child", { timeout: 10000 });

  const clickRow = (name) => page.evaluate((n) => {
    // Device cards are toggle buttons (aria-pressed) since the a11y pass.
    const el = [...document.querySelectorAll("button[aria-pressed]")].find(
      (d) => d.textContent.trim().startsWith(n));
    if (!el) throw new Error("row not found: " + n);
    el.click();
  }, name);

  await clickRow("Moog Matriarch");
  await new Promise((r) => setTimeout(r, 300));
  const both = await page.evaluate(() => {
    const t = document.body.innerText;
    const m = t.match(/Walkthrough — (\d+) questions/);
    return { focus: t.includes("Focus mix"), walk: m ? Number(m[1]) : null };
  });
  ok(both.focus, "one device selected: Focus mix pill shown");
  ok(both.walk !== null && both.walk > 20, `one device selected: Walkthrough pill shows item count (${both.walk})`);

  await clickRow("Make Noise Maths");
  await new Promise((r) => setTimeout(r, 300));
  const two = await page.evaluate(() => ({
    focus: document.body.innerText.includes("Focus mix — 2 devices"),
    walk: document.body.innerText.includes("Walkthrough"),
  }));
  ok(two.focus, "two devices: Focus mix pill counts 2");
  ok(!two.walk, "two devices: Walkthrough pill hidden");

  await clickRow("Make Noise Maths"); // deselect back to one
  await new Promise((r) => setTimeout(r, 300));
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.includes("Walkthrough"));
    btn.click();
  });
  await new Promise((r) => setTimeout(r, 500));
  const inSession = await page.evaluate(() => {
    const t = document.body.innerText;
    return !t.includes("PATCH BUILDS") && t.length > 100;
  });
  ok(inSession, "clicking Walkthrough leaves home and starts a session");
} catch (e) {
  fails.push("exception: " + e.message);
  console.log("FAIL exception: " + e.message);
} finally {
  await browser.close();
  server.close();
}

if (fails.length) { console.error(`\n${fails.length} FAILURE(S)`); process.exit(1); }
console.log("\nALL WALKTHROUGH TESTS PASS");
