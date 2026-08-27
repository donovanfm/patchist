# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + full Eurorack roster — Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug, XPO), MI (Stages, Tides, Warps), 4ms (Ensemble Oscillator, SWN), Utilities Row (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 4,663,753 bytes, 7,741 lines
- sha256: e09417df01cf1a9e896f23728e7e8fb5d8792ceaa9118cdfb6112be78f02d2a0
- Storage key: patchist-v1 · 29 devices · ~435 items · answer-tell audit clean (0 strong tells, 0 leaks) · Focus Mix feature live · every owned Eurorack module covered

## Split format (context-safe working files)
- patchist-code.jsx (~620 KB) — all app code/data; 22 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~2.8 MB) — 22 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
