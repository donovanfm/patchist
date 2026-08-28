// shot-backup.mjs — end-to-end test of the progress Export/Import feature.
// Serves docs/, then in TWO isolated browser contexts (simulating Safari vs a
// Home-Screen app, which do not share storage on iOS):
//   Context A: seed progress via localStorage, load app, click Export, read
//              the textarea's JSON, assert wrapper shape + seeded srs entry.
//   Context B: fresh (empty) storage, load app, click Import, paste the JSON,
//              Apply, assert success message; reload and assert the progress
//              persisted (localStorage now holds the imported srs).
// Also asserts a garbage paste produces the error message, not a crash.
// Unsandboxed (headless Chrome), localhost only.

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
const URL = `http://127.0.0.1:${port}/`;

const SEED = {
  srs: { m1: { iv: 3, ease: 2.6, reps: 2, lapses: 0, due: Date.now() + 86400000 } },
  stats: { streak: 4, lastDay: "2026-08-27", answered: 42, builds: {} },
  customDevices: [], userPatches: [], settings: { panelFit: false }, opinions: {},
};

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const fails = [];
const ok = (cond, label) => { console.log((cond ? "PASS " : "FAIL ") + label); if (!cond) fails.push(label); };

async function newPage(ctx) {
  const page = await ctx.newPage();
  await page.setViewport({ width: 430, height: 932 });
  page.on("pageerror", (e) => fails.push("pageerror: " + e.message));
  return page;
}
const clickByText = (page, text) =>
  page.evaluate((t) => {
    const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.includes(t));
    if (!btn) throw new Error("button not found: " + t);
    btn.click();
  }, text);

try {
  // ---- Context A: "Safari" with existing progress ----
  const ctxA = await browser.createBrowserContext();
  const pageA = await newPage(ctxA);
  await pageA.goto(URL, { waitUntil: "networkidle0" });
  await pageA.evaluate((seed) => localStorage.setItem("patchist-v1", JSON.stringify(seed)), SEED);
  await pageA.reload({ waitUntil: "networkidle0" });
  await pageA.waitForSelector("#root :first-child", { timeout: 10000 });

  const streakShown = await pageA.evaluate(() => document.body.innerText.includes("4d"));
  ok(streakShown, "A: seeded streak renders (4d)");

  await clickByText(pageA, "Export progress");
  await pageA.waitForSelector("textarea", { timeout: 5000 });
  const exported = await pageA.$eval("textarea", (t) => t.value);
  let wrapper = null;
  try { wrapper = JSON.parse(exported); } catch (e) {}
  ok(wrapper && wrapper.app === "patchist" && wrapper.version === 1, "A: export wrapper shape");
  ok(wrapper && wrapper.state && wrapper.state.srs && wrapper.state.srs.m1 && wrapper.state.srs.m1.reps === 2, "A: export carries seeded srs");
  ok(wrapper && wrapper.state.stats && wrapper.state.stats.answered === 42, "A: export carries stats");

  // ---- Context B: "Home-Screen app" with empty storage ----
  const ctxB = await browser.createBrowserContext();
  const pageB = await newPage(ctxB);
  await pageB.goto(URL, { waitUntil: "networkidle0" });
  await pageB.waitForSelector("#root :first-child", { timeout: 10000 });
  const emptyBefore = await pageB.evaluate(() => localStorage.getItem("patchist-v1") === null);
  ok(emptyBefore, "B: starts with no stored progress");

  // Garbage paste first: expect error message, no crash.
  await clickByText(pageB, "Import progress");
  await pageB.waitForSelector("textarea", { timeout: 5000 });
  await pageB.$eval("textarea", (t) => {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
    setter.call(t, "not json at all");
    t.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await clickByText(pageB, "Apply import");
  await new Promise((r) => setTimeout(r, 300));
  const errShown = await pageB.evaluate(() => document.body.innerText.includes("doesn't parse"));
  ok(errShown, "B: garbage paste shows parse error");

  // Real import.
  await pageB.$eval("textarea", (t, v) => {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
    setter.call(t, v);
    t.dispatchEvent(new Event("input", { bubbles: true }));
  }, exported);
  await clickByText(pageB, "Apply import");
  await new Promise((r) => setTimeout(r, 500));
  const okShown = await pageB.evaluate(() => document.body.innerText.includes("Imported ✓"));
  ok(okShown, "B: success message after apply");

  const persisted = await pageB.evaluate(() => JSON.parse(localStorage.getItem("patchist-v1") || "null"));
  ok(persisted && persisted.srs && persisted.srs.m1 && persisted.srs.m1.reps === 2, "B: srs persisted to storage");
  ok(persisted && persisted.stats && persisted.stats.streak === 4, "B: stats persisted to storage");

  // Reload survives.
  await pageB.reload({ waitUntil: "networkidle0" });
  await pageB.waitForSelector("#root :first-child", { timeout: 10000 });
  const streakAfter = await pageB.evaluate(() => document.body.innerText.includes("4d"));
  ok(streakAfter, "B: streak renders after reload (4d)");
} catch (e) {
  fails.push("exception: " + e.message);
  console.log("FAIL exception: " + e.message);
} finally {
  await browser.close();
  server.close();
}

if (fails.length) { console.error(`\n${fails.length} FAILURE(S)`); process.exit(1); }
console.log("\nALL BACKUP TESTS PASS");
