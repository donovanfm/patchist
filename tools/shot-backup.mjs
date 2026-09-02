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
  // A streak only displays while alive (fed today or yesterday), so seed it
  // with today's LOCAL day key — the same format the app writes.
  stats: { streak: 4, lastDay: (() => { const d = new Date(); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })(), answered: 42, builds: {} },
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

  // Copy button writes the export string to the real clipboard.
  await ctxA.overridePermissions(URL.replace(/\/$/, ""), ["clipboard-read", "clipboard-write", "clipboard-sanitized-write"]);
  await clickByText(pageA, "Copy to clipboard");
  await new Promise((r) => setTimeout(r, 400));
  const copiedMsg = await pageA.evaluate(() => document.body.innerText.includes("Copied to clipboard ✓"));
  ok(copiedMsg, "A: copy button reports success");
  const clip = await pageA.evaluate(() => navigator.clipboard.readText());
  ok(clip === exported, "A: clipboard holds the exact export string");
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

  // ---- Context C: import INTO existing data → conflict prompt, then merge ----
  // Local has: m1 reviewed RECENTLY as a lapse (iv 0, due in 10 min) and m2
  // reviewed long ago. Import has: m1 stale-mature (later due but OLDER
  // review) and m3 unknown locally. Correct merge: keep local m1 (fresh lapse
  // beats stale record), take imported m2 only if newer (it is), add m3.
  const NOW = Date.now();
  const LOCAL = {
    srs: {
      m1: { iv: 0, ease: 2.3, reps: 0, lapses: 1, due: NOW + 10 * 60 * 1000 },        // lapsed just now
      m2: { iv: 1, ease: 2.5, reps: 1, lapses: 0, due: NOW - 9 * 86400000 },          // reviewed 10 days ago
    },
    stats: { streak: 2, lastDay: "2026-08-20", answered: 10, builds: {} },
    customDevices: [], userPatches: [], settings: { panelFit: false }, opinions: {},
  };
  const IMPORT_STATE = {
    app: "patchist", version: 1, exported: new Date().toISOString(),
    state: {
      srs: {
        m1: { iv: 6, ease: 2.7, reps: 3, lapses: 0, due: NOW + 4 * 86400000 },        // reviewed 2 days ago (stale vs local lapse)
        m2: { iv: 3, ease: 2.6, reps: 2, lapses: 0, due: NOW + 2 * 86400000 },        // reviewed 1 day ago (newer than local)
        m3: { iv: 1, ease: 2.5, reps: 1, lapses: 0, due: NOW + 86400000 },            // unknown locally
      },
      stats: { streak: 7, lastDay: "2026-08-27", answered: 99, builds: {} },
      customDevices: [], userPatches: [], settings: { panelFit: true }, opinions: {},
    },
  };
  const ctxC = await browser.createBrowserContext();
  const pageC = await newPage(ctxC);
  await pageC.goto(URL, { waitUntil: "networkidle0" });
  await pageC.evaluate((seed) => localStorage.setItem("patchist-v1", JSON.stringify(seed)), LOCAL);
  await pageC.reload({ waitUntil: "networkidle0" });
  await pageC.waitForSelector("#root :first-child", { timeout: 10000 });

  await clickByText(pageC, "Import progress");
  await pageC.waitForSelector("textarea", { timeout: 5000 });
  await pageC.$eval("textarea", (t, v) => {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
    setter.call(t, v);
    t.dispatchEvent(new Event("input", { bubbles: true }));
  }, JSON.stringify(IMPORT_STATE));
  await clickByText(pageC, "Apply import");
  await new Promise((r) => setTimeout(r, 300));
  const conflictShown = await pageC.evaluate(() =>
    document.body.innerText.includes("already has history for 2 items"));
  ok(conflictShown, "C: conflict prompt appears instead of silent overwrite");

  await clickByText(pageC, "Merge");
  await new Promise((r) => setTimeout(r, 500));
  const mergedMsg = await pageC.evaluate(() => document.body.innerText.includes("Merged ✓"));
  ok(mergedMsg, "C: merge success message");
  const merged = await pageC.evaluate(() => JSON.parse(localStorage.getItem("patchist-v1")));
  ok(merged.srs.m1.lapses === 1 && merged.srs.m1.iv === 0, "C: fresh local lapse beats stale mature import (m1)");
  ok(merged.srs.m2.reps === 2 && merged.srs.m2.iv === 3, "C: newer imported review wins (m2)");
  ok(merged.srs.m3 && merged.srs.m3.reps === 1, "C: import-only item added (m3)");
  ok(merged.stats.streak === 7 && merged.stats.answered === 99, "C: stats take the max");
  ok(merged.stats.lastDay === "2026-08-27", "C: later lastDay wins");
  ok(merged.settings.panelFit === false, "C: local display settings kept on merge");

  // ---- Context D: same conflict, choose Replace ----
  const ctxD = await browser.createBrowserContext();
  const pageD = await newPage(ctxD);
  await pageD.goto(URL, { waitUntil: "networkidle0" });
  await pageD.evaluate((seed) => localStorage.setItem("patchist-v1", JSON.stringify(seed)), LOCAL);
  await pageD.reload({ waitUntil: "networkidle0" });
  await pageD.waitForSelector("#root :first-child", { timeout: 10000 });
  await clickByText(pageD, "Import progress");
  await pageD.waitForSelector("textarea", { timeout: 5000 });
  await pageD.$eval("textarea", (t, v) => {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
    setter.call(t, v);
    t.dispatchEvent(new Event("input", { bubbles: true }));
  }, JSON.stringify(IMPORT_STATE));
  await clickByText(pageD, "Apply import");
  await new Promise((r) => setTimeout(r, 300));
  await clickByText(pageD, "Replace");
  await new Promise((r) => setTimeout(r, 500));
  const replaced = await pageD.evaluate(() => JSON.parse(localStorage.getItem("patchist-v1")));
  ok(replaced.srs.m1.reps === 3 && replaced.srs.m1.lapses === 0, "D: replace takes the import verbatim (m1)");
  ok(replaced.stats.answered === 99 && replaced.settings.panelFit === true, "D: replace takes import stats and settings");
} catch (e) {
  fails.push("exception: " + e.message);
  console.log("FAIL exception: " + e.message);
} finally {
  await browser.close();
  server.close();
}

if (fails.length) { console.error(`\n${fails.length} FAILURE(S)`); process.exit(1); }
console.log("\nALL BACKUP TESTS PASS");
