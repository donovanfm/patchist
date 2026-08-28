# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: "Generative Pack" + patch·ist rebrand + full Eurorack roster + pedal wing — Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug, XPO), MI (Stages, Tides, Warps), 4ms (Ensemble Oscillator, SWN), Utilities Row, pedals (DBA Rooms, Hologram Chroma Console, Chase Bliss Mood MkII / Bad Mood / Lost + Found / Reverse Mode C) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 5,786,895 bytes, 10,531 lines
- sha256: 6012d453184e2107b11e6260ac0c3c47246e33e30a5f42cd4b28045a4e1dfb28
- Storage key: patchist-v1 · 35 devices · ~644 items · 35 field-manual chapters · answer-tell audit clean (0 strong tells, 0 leaks; longest-correct rebalanced to 55%) · Focus Mix + progress Export/Import (merge-aware) live · depth Waves 0–2 done per COVERAGE.md (Waves 0–1: Beads, Mother-32, Labyrinth, Subharmonicon, DFAM + corrections; Wave 2: Matriarch, Microcosm, Warps, XPO, EnOsc, SWN)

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
