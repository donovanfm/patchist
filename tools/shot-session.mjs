// shot-session.mjs — drives real sessions in headless Chrome to verify the
// session-flow fixes: the progress counter and always-visible exit button on
// a phone-width viewport, day credit on the FIRST answer (not session end),
// retry rounds labelled and capped, the end card counting first-pass results
// only, and a judgment's recorded opinion surviving the grade that follows it
// in the same tap (the old closure-based persist clobbered it).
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

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const fails = [];
const ok = (cond, label) => { console.log((cond ? "PASS " : "FAIL ") + label); if (!cond) fails.push(label); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const WIDTH = 390;

const localToday = () => { const d = new Date(); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

async function openApp() {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: WIDTH, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  page.on("pageerror", (e) => fails.push("pageerror: " + e.message));
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForFunction(() => document.body.innerText.includes("Daily mix"), { timeout: 20000 });
  return page;
}

const clickText = (page, text) => page.evaluate((t) => {
  const b = [...document.querySelectorAll("button")].find((x) => x.textContent.trim().startsWith(t));
  if (!b) throw new Error("button not found: " + t);
  b.click();
}, text);

async function startWalkthrough(page, deviceName) {
  await page.evaluate((n) => {
    const el = [...document.querySelectorAll("button[aria-pressed]")].find((d) => d.textContent.trim().startsWith(n));
    if (!el) throw new Error("device card not found: " + n);
    el.click();
  }, deviceName);
  await sleep(200);
  await clickText(page, "Walkthrough —");
  await sleep(300);
}

// Answer whatever item is on screen. `recallGrade` picks the recall
// self-grade so a test can force a guaranteed miss. Returns the kind seen.
async function answerOnce(page, { recallGrade = "I had it", judgmentHook = null } = {}) {
  const kind = await page.evaluate(() => {
    const t = document.body.innerText; // CSS uppercases the kind badges, so match case-insensitively
    if (/judgment call/i.test(t)) return "judgment";
    if (/free recall/i.test(t)) return "recall";
    if (/build the chain/i.test(t)) return "chain";
    if (document.querySelector("button[aria-label]") && !document.querySelector("button[aria-disabled]")) return "locate";
    return "mc";
  });
  if (kind === "mc") {
    await page.evaluate(() => {
      const b = document.querySelector("button[aria-disabled='false']");
      if (!b) throw new Error("no mc option on screen: " + document.body.innerText.slice(0, 300).replace(/\n/g, " | "));
      b.click();
    });
    await sleep(120);
    await clickText(page, "Next ▸");
  } else if (kind === "locate") {
    await page.evaluate(() => document.querySelector("button[aria-label]").click());
    await sleep(120);
    await clickText(page, "Next ▸");
  } else if (kind === "recall") {
    await clickText(page, "Reveal answer");
    await sleep(120);
    await clickText(page, recallGrade);
  } else if (kind === "judgment") {
    await page.evaluate(() => document.querySelector("button[aria-disabled='false']").click());
    await sleep(120);
    if (judgmentHook) await judgmentHook();
    const agree = await page.evaluate(() => !![...document.querySelectorAll("button")].find((b) => b.textContent.startsWith("Great minds")));
    await clickText(page, agree ? "Great minds" : "I stand by mine");
  } else if (kind === "chain") {
    // Tap every pool chip in order, then check — correctness doesn't matter here.
    await page.evaluate(() => {
      const pool = [...document.querySelectorAll("button")].filter((b) => b.textContent.trim() && !["Check chain", "Hint", "exit"].includes(b.textContent.trim()) && !b.getAttribute("aria-label"));
      // chips live after the target text; click those not yet in the chain by clicking first visible pool button repeatedly
    });
    for (let i = 0; i < 8; i++) {
      const clicked = await page.evaluate(() => {
        const btns = [...document.querySelectorAll("button")];
        const check = btns.find((b) => b.textContent.trim() === "Check chain");
        if (!check) return false;
        // pool chips render between the chain box and the Check button
        const pool = btns.filter((b) => b.compareDocumentPosition(check) & Node.DOCUMENT_POSITION_FOLLOWING && !b.disabled && b.textContent.trim() && !["exit", "Hint"].includes(b.textContent.trim()) && b.style.padding === "10px 14px");
        if (!pool.length) return false;
        pool[0].click();
        return true;
      });
      if (!clicked) break;
      await sleep(60);
    }
    await clickText(page, "Check chain");
    await sleep(120);
    await clickText(page, "Next ▸");
  }
  await sleep(120);
  return kind;
}

const readStore = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("patchist-v1") || "null"));

try {
  /* ---------- A: progress header, day credit, retry round, first-pass stats ---------- */
  {
    const page = await openApp();
    await startWalkthrough(page, "Death By Audio Rooms");
    const header = await page.evaluate(() => {
      const t = document.body.innerText;
      const exit = [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "exit");
      const r = exit && exit.getBoundingClientRect();
      return { counter: /1 \/ \d+/.test(t), exitRight: r ? r.right : null, exitH: r ? r.height : 0, dots: document.querySelectorAll("span[style*='border-radius: 50%']").length };
    });
    ok(header.counter, "A: header shows an 'n / N' counter instead of dots");
    ok(header.exitRight !== null && header.exitRight <= WIDTH, `A: exit button is inside a ${WIDTH}px viewport (right edge ${Math.round(header.exitRight)})`);
    ok(header.exitH >= 36, `A: exit tap target is ≥36px tall (${Math.round(header.exitH)})`);

    const total = await page.evaluate(() => Number(document.body.innerText.match(/1 \/ (\d+)/)[1]));
    // First answer → day credited immediately (no waiting for session end).
    await answerOnce(page, { recallGrade: "I missed part of it" });
    const s1 = await readStore(page);
    ok(s1 && s1.stats.lastDay === localToday() && s1.stats.streak === 1, "A: first answer credits today's LOCAL day and starts the streak");
    ok(s1 && Object.keys(s1.srs).length === 1, "A: first answer graded into srs");

    // Miss every recall so a retry round is guaranteed; count first-pass kinds.
    let misses = 0, seenRecall = false;
    for (let i = 1; i < total; i++) {
      const k = await answerOnce(page, { recallGrade: "I missed part of it" });
      if (k === "recall") { misses++; seenRecall = true; }
    }
    if (!seenRecall) misses = 0;
    const round = await page.evaluate(() => document.body.innerText.match(/round 2 · (\d+) to clear/));
    ok(round !== null, "A: after the first pass a labelled retry round starts");
    ok(round && Number(round[1]) >= 1, `A: retry round lists the misses (${round && round[1]})`);
    const s2 = await readStore(page);
    ok(s2.stats.answered === total, `A: 'answered' counts the first pass only (${s2.stats.answered} of ${total})`);

    // Answer until the session ends (mc guesses can miss again, so allow
    // for the capped extra rounds).
    for (let i = 0; i < total * 3; i++) {
      const done = await page.evaluate(() => document.body.innerText.includes("Session patched."));
      if (done) break;
      await answerOnce(page, { recallGrade: "I had it" });
    }
    const end = await page.evaluate(() => document.body.innerText.match(/(\d+)\/(\d+) first-try/));
    ok(end && Number(end[2]) === total, `A: end card denominator is the first pass (${end && end[2]} of ${total})`);
    ok(end && Number(end[1]) <= total - 1, `A: retried-then-correct items are not counted as first-try (${end && end[1]}/${total})`);
    ok(s2.stats.answered === (await readStore(page)).stats.answered, "A: retry-round answers didn't inflate 'answered'");
    await page.browserContext().close();
  }

  /* ---------- B: retry rounds are capped ---------- */
  {
    const page = await openApp();
    await startWalkthrough(page, "Death By Audio Rooms");
    const total = await page.evaluate(() => Number(document.body.innerText.match(/1 \/ (\d+)/)[1]));
    // Miss the recall forever: pass 1, round 2, round 3, then the session must end.
    let steps = 0, ended = false;
    while (steps < total * 3 + 2) {
      const done = await page.evaluate(() => document.body.innerText.includes("Session patched."));
      if (done) { ended = true; break; }
      await answerOnce(page, { recallGrade: "I missed part of it" });
      steps++;
    }
    ok(ended, `B: a perpetually-missed item ends the session after the retry cap (${steps} steps)`);
    const stillOpen = await page.evaluate(() => (document.body.innerText.match(/(\d+) still open/) || [])[1]);
    ok(stillOpen && Number(stillOpen) >= 1, `B: end card reports the still-open items (${stillOpen})`);
    await page.browserContext().close();
  }

  /* ---------- C: judgment opinion survives the grade in the same tap ---------- */
  {
    const page = await openApp();
    await startWalkthrough(page, "Combinations & Genres");
    const total = await page.evaluate(() => Number(document.body.innerText.match(/1 \/ (\d+)/)[1]));
    let hit = false;
    for (let i = 0; i < total && !hit; i++) {
      const kind = await page.evaluate(() => /judgment call/i.test(document.body.innerText) ? "judgment" : "other");
      if (kind !== "judgment") { await answerOnce(page); continue; }
      const before = await readStore(page);
      const beforeOps = before ? Object.keys(before.opinions || {}).length : 0;
      const beforeSrs = before ? Object.keys(before.srs || {}).length : 0;
      await answerOnce(page); // picks an option, then saves the opinion + grades in one handler
      await sleep(150);
      const after = await readStore(page);
      ok(Object.keys(after.opinions).length === beforeOps + 1, "C: judgment opinion is in storage right after the tap");
      ok(Object.keys(after.srs).length === beforeSrs + 1, "C: the same tap's grade is in storage too (no clobber either way)");
      hit = true;
    }
    ok(hit, "C: combos walkthrough reached a judgment item");
    await page.browserContext().close();
  }
} catch (e) {
  fails.push("exception: " + e.message);
  console.log("FAIL exception:", e.message);
} finally {
  await browser.close();
  server.close();
}

if (fails.length) { console.log(`\n${fails.length} FAILURE(S)`); process.exit(1); }
console.log("\nALL SESSION TESTS PASS");
