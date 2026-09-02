// Unit tests for patch·ist's pure logic (SRS grading, local-day streaks,
// progress import/merge, custom-device validation) plus content invariants
// (unique ids, build refs resolve, panel anchors exist).
//
// The app is a single JSX file that also exports its pure helpers, so this
// bundles patchist-code.jsx with esbuild into the scratch build/ directory
// and imports the result — no test framework beyond node:test.
//
//   node tools/test-logic.mjs        (sandbox-safe: no browser, no network)
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "build", "logic-under-test.mjs");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
execFileSync(path.join(ROOT, "node_modules", ".bin", "esbuild"), [
  path.join(ROOT, "patchist-code.jsx"),
  "--bundle", "--format=esm", "--platform=node", "--jsx=automatic",
  "--external:react", "--external:react/jsx-runtime",
  `--outfile=${OUT}`,
], { stdio: ["ignore", "ignore", "inherit"] });

const L = await import(pathToFileURL(OUT).href);
const DAY = 24 * 60 * 60 * 1000;

/* ---------- gradeItem ---------- */
test("gradeItem: first correct answers step 1 → 3 days, then ease-scaled", () => {
  const t0 = Date.now();
  const r1 = L.gradeItem(undefined, true);
  assert.equal(r1.iv, 1);
  assert.equal(r1.reps, 1);
  assert.ok(Math.abs(r1.due - (t0 + DAY)) < 2000);
  const r2 = L.gradeItem(r1, true);
  assert.equal(r2.iv, 3);
  const r3 = L.gradeItem(r2, true);
  assert.equal(r3.iv, Math.round(3 * r2.ease));
});

test("gradeItem: a miss resets the interval, bumps lapses, and comes back in 10 minutes", () => {
  const rec = L.gradeItem(L.gradeItem(undefined, true), true);
  const miss = L.gradeItem(rec, false);
  assert.equal(miss.iv, 0);
  assert.equal(miss.reps, 0);
  assert.equal(miss.lapses, 1);
  assert.ok(miss.ease < rec.ease);
  assert.ok(Math.abs(miss.due - (Date.now() + 10 * 60 * 1000)) < 2000);
});

test("lastReviewed recovers the grading instant from a stored record", () => {
  const before = Date.now();
  const rec = L.gradeItem(undefined, true);
  assert.ok(Math.abs(L.lastReviewed(rec) - before) < 2000);
  const miss = L.gradeItem(rec, false);
  assert.ok(Math.abs(L.lastReviewed(miss) - before) < 2000);
});

/* ---------- local-day calendar ---------- */
test("localDayKey uses the local calendar date, not UTC", () => {
  // 23:30 local on Jan 31 is Feb 1 in UTC for any zone east of UTC-0:30 —
  // the key must still say Jan 31.
  const d = new Date(2026, 0, 31, 23, 30);
  assert.equal(L.localDayKey(d), "2026-01-31");
  assert.equal(L.dayBefore("2026-03-01"), "2026-02-28");
  assert.equal(L.dayBefore("2026-01-01"), "2025-12-31");
});

test("creditDay: consecutive local evenings extend the streak, a gap resets it, same day is idempotent", () => {
  const mon = new Date(2026, 8, 7, 21, 0); // 9pm
  const tue = new Date(2026, 8, 8, 22, 30);
  const thu = new Date(2026, 8, 10, 8, 0);
  let s = L.creditDay({ streak: 0, lastDay: null, answered: 0, builds: {} }, mon);
  assert.equal(s.streak, 1);
  s = L.creditDay(s, new Date(2026, 8, 7, 23, 0));
  assert.equal(s.streak, 1, "second session the same day doesn't double-count");
  s = L.creditDay(s, tue);
  assert.equal(s.streak, 2);
  s = L.creditDay(s, thu);
  assert.equal(s.streak, 1, "skipping a day resets");
});

test("creditDay survives the DST change-over weekend", () => {
  // US DST ends 2026-11-01; Saturday → Sunday is a 25-hour day.
  let s = L.creditDay({ streak: 4, lastDay: "2026-10-31" }, new Date(2026, 10, 1, 20, 0));
  assert.equal(s.streak, 5);
});

test("displayStreak shows the streak only while it's alive (fed today or yesterday)", () => {
  const stats = { streak: 12, lastDay: "2026-09-01" };
  assert.equal(L.displayStreak(stats, new Date(2026, 8, 1, 12)), 12);
  assert.equal(L.displayStreak(stats, new Date(2026, 8, 2, 12)), 12);
  assert.equal(L.displayStreak(stats, new Date(2026, 8, 3, 12)), 0);
  assert.equal(L.displayStreak({ streak: 0, lastDay: null }, new Date()), 0);
});

/* ---------- import / merge ---------- */
const mkState = (over) => L.normalizeState({ ...over });

test("parseImport accepts the export wrapper and a bare state, rejects junk", () => {
  const bare = { srs: { m1: L.gradeItem(undefined, true) } };
  assert.ok(L.parseImport(JSON.stringify(bare)).state);
  assert.ok(L.parseImport(JSON.stringify({ app: "patchist", version: 1, state: bare })).state);
  assert.ok(L.parseImport("not json").error);
  assert.ok(L.parseImport(JSON.stringify([1, 2])).error);
  assert.ok(L.parseImport(JSON.stringify({ hello: 1 })).error);
});

test("mergeStates keeps the more recently reviewed record per item and adds missing ones", () => {
  const now = Date.now();
  const older = { iv: 3, ease: 2.5, reps: 2, lapses: 0, due: now - 5 * DAY + 3 * DAY }; // reviewed 5 days ago
  const newerLapse = { iv: 0, ease: 2.3, reps: 0, lapses: 1, due: now - DAY + 10 * 60 * 1000 }; // missed yesterday
  const onlyLocal = { iv: 1, ease: 2.5, reps: 1, lapses: 0, due: now + DAY };
  const onlyIncoming = { iv: 1, ease: 2.5, reps: 1, lapses: 0, due: now + DAY };
  const local = mkState({ srs: { a: older, l: onlyLocal }, stats: { streak: 2, answered: 10, lastDay: "2026-08-01", builds: { x: true } } });
  const incoming = mkState({ srs: { a: newerLapse, i: onlyIncoming }, stats: { streak: 5, answered: 4, lastDay: "2026-08-03", builds: { y: true } } });
  const m = L.mergeStates(local, incoming);
  assert.equal(m.updated, 1);
  assert.equal(m.added, 1);
  assert.deepEqual(m.state.srs.a, newerLapse, "a fresh lapse beats a stale mature record");
  assert.deepEqual(m.state.srs.l, onlyLocal);
  assert.deepEqual(m.state.srs.i, onlyIncoming);
  assert.equal(m.state.stats.streak, 5);
  assert.equal(m.state.stats.answered, 10);
  assert.equal(m.state.stats.lastDay, "2026-08-03");
  assert.deepEqual(m.state.stats.builds, { x: true, y: true });
});

test("mergeStates keeps local display settings and local opinions on conflict", () => {
  const local = mkState({ settings: { panelFit: true }, opinions: { j1: { stance: "stand", note: "mine" } } });
  const incoming = mkState({ settings: { panelFit: false }, opinions: { j1: { stance: "agree", note: "" }, j2: { stance: "agree", note: "" } } });
  const m = L.mergeStates(local, incoming);
  assert.equal(m.state.settings.panelFit, true);
  assert.equal(m.state.opinions.j1.stance, "stand");
  assert.equal(m.state.opinions.j2.stance, "agree");
});

/* ---------- custom device validation ---------- */
const goodDevice = () => ({
  id: "my-rings", name: "Rings", items: [
    { id: "my-rings-1", q: "Q?", options: ["a", "b", "c"], a: 1, why: "because" },
    { id: "my-rings-2", kind: "recall", q: "Q?", ans: "A", why: "because" },
  ],
});

test("validateCustomDevice accepts a well-formed device and fills defaults", () => {
  const d = L.validateCustomDevice(goodDevice());
  assert.equal(d.items[0].kind, "mc");
  assert.deepEqual(d.items[0].tags, []);
  assert.equal(d.items[0].zone, null);
});

test("validateCustomDevice rejects everything Session would crash on", () => {
  const bad = (mutate) => { const d = goodDevice(); mutate(d); assert.throws(() => L.validateCustomDevice(d)); };
  bad((d) => { d.id = "maths"; });                             // built-in device id
  bad((d) => { d.items[0].id = "m1"; });                       // built-in item id
  bad((d) => { d.items[1].id = "my-rings-1"; });               // duplicate within device
  bad((d) => { d.items[0].kind = "chain"; });                  // unsupported kind
  bad((d) => { d.items[0].kind = "locate"; });
  bad((d) => { d.items[0].a = 3; });                           // out of range
  bad((d) => { d.items[0].a = "0"; });                         // wrong type
  bad((d) => { d.items[0].options = ["only one"]; });
  bad((d) => { d.items[0].options = ["a", { x: 1 }]; });       // non-string option
  bad((d) => { d.items[0].q = { text: "obj" }; });             // non-string q
  bad((d) => { d.items[1].ans = ""; });
  bad((d) => { d.items = []; });
});

/* ---------- content invariants ---------- */
const allDevices = [...L.CORE_DEVICES, L.COMBO_DEVICE];
const allItems = allDevices.flatMap((d) => d.items.map((it) => ({ ...it, deviceId: d.id })));

test("item ids are globally unique across core devices and combos", () => {
  const seen = new Map();
  for (const it of allItems) {
    assert.ok(!seen.has(it.id), `duplicate id ${it.id} in ${it.deviceId} and ${seen.get(it.id)}`);
    seen.set(it.id, it.deviceId);
  }
});

test("every mc item keeps the correct option first (a === 0) with four distinct options", () => {
  for (const it of allItems.filter((x) => x.kind === "mc")) {
    assert.equal(it.a, 0, it.id);
    assert.equal(it.options.length, 4, it.id);
    assert.equal(new Set(it.options).size, 4, `${it.id} has duplicate options`);
    assert.ok(it.why && it.why.length > 20, `${it.id} has no why`);
  }
});

test("every recall item has ans and why", () => {
  for (const it of allItems.filter((x) => x.kind === "recall")) {
    assert.ok(it.ans && it.ans.length > 10, it.id);
    assert.ok(it.why && it.why.length > 20, `${it.id} has no why`);
  }
});

test("every build step ref resolves to an item", () => {
  const ids = new Set(allItems.map((it) => it.id));
  for (const b of L.BUILDS) for (const s of b.steps) assert.ok(ids.has(s.ref), `${b.id} → ${s.ref}`);
});

test("every item zone anchor exists on its device's panel (coarse or fine)", () => {
  for (const it of allItems) {
    if (!it.zone) continue;
    const p = L.PANELS[it.deviceId];
    if (!p) continue; // panel-less devices (utils, combos) carry zones only as metadata
    const inCoarse = p.zones.some((z) => z.id === it.zone);
    const inFine = (p.fine || []).some((z) => z.id === it.zone);
    assert.ok(inCoarse || inFine, `${it.id} → zone ${it.zone} not on ${it.deviceId}`);
    if (it.kind === "locate" && it.fine) assert.ok(inFine, `${it.id} is fine but zone is coarse`);
    if (it.kind === "locate" && !it.fine) assert.ok(inCoarse, `${it.id} is coarse but zone is fine`);
  }
});
