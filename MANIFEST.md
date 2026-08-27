# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon, Wogglebug) + MI additions (Stages, Tides) + Utilities Row (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 3,910,965 bytes, 7,246 lines
- sha256: 397097d4f065af4142e2f9448c2bdd93c680db6e47a0ac0e3b3c2b37f85ef102
- Storage key: patchist-v1 · 25 devices · ~395 items · answer-tell audit clean (0 strong tells, 0 leaks) · Focus Mix feature live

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
