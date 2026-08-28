# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: "Generative Pack" + patch·ist rebrand + full Eurorack roster + pedal wing — Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug, XPO), MI (Stages, Tides, Warps), 4ms (Ensemble Oscillator, SWN), Utilities Row, pedals (DBA Rooms, Hologram Chroma Console, Chase Bliss Mood MkII / Bad Mood / Lost + Found / Reverse Mode C) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 5,920,573 bytes, 12,371 lines
- sha256: 7398d1abab3dcb6cabf0a15c8e300fe16410f4be6e64d4d6268cfdb11047ee79
- Storage key: patchist-v1 · 35 devices · ~799 items · 35 field-manual chapters · answer-tell audit clean (0 strong tells, 0 leaks; longest-correct 56%) · Focus Mix + progress Export/Import (merge-aware) live · **COVERAGE.md depth plan COMPLETE (Waves 0–4)** — every device audited against its official manual and filled; combos section covers every device

## Split format (context-safe working files)
- patchist-code.jsx (~720 KB) — all app code/data; 34 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~4.9 MB) — 34 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
