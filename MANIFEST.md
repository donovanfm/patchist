# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: "Generative Pack" + patch·ist rebrand + full Eurorack roster + pedal wing — Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug, XPO), MI (Stages, Tides, Warps), 4ms (Ensemble Oscillator, SWN), Utilities Row, pedals (DBA Rooms, Hologram Chroma Console, Chase Bliss Mood MkII / Bad Mood / Lost + Found / Reverse Mode C) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 5,725,063 bytes, 9,594 lines
- sha256: 622985b2ff18d9c6ae37f61fbaab49d26e4a742d137c8f8d14153bdc5c93ef9f
- Storage key: patchist-v1 · 35 devices · ~586 items · 35 field-manual chapters · answer-tell audit clean (0 strong tells, 0 leaks) · Focus Mix feature live · every owned Eurorack module covered + six pedals + pedal-wing combo pass + Pedal Wing lesson · depth Waves 0–1 done per COVERAGE.md (Beads, Mother-32, Labyrinth, Subharmonicon, DFAM filled; XPO sync + Beads bd4 corrected)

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
