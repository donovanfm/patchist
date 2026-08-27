# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: "Generative Pack" + patch·ist rebrand + full Eurorack roster + pedal wing — Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug, XPO), MI (Stages, Tides, Warps), 4ms (Ensemble Oscillator, SWN), Utilities Row, pedals (DBA Rooms, Hologram Chroma Console, Chase Bliss Mood MkII / Bad Mood / Lost + Found) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 5,515,684 bytes, 8,624 lines
- sha256: 96ac4ac1da360b0f263bebcce7c0d6f871aa97cae1b1a4d1e9c368f588f411cc
- Storage key: patchist-v1 · 34 devices · ~503 items · 34 field-manual chapters · answer-tell audit clean (0 strong tells, 0 leaks) · Focus Mix feature live · every owned Eurorack module covered + first five pedals + pedal-wing combo pass (xp1–xhp1)

## Split format (context-safe working files)
- patchist-code.jsx (~700 KB) — all app code/data; 33 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~4.8 MB) — 33 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
