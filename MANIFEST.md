# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi, Echophon) + MI additions (Stages, Tides) + Utilities Row (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 3,708,867 bytes, 7,038 lines
- sha256: b84dd13db624bf5ab82999f40ec035d5fa78603216e97edebd0676518f4edd75
- Storage key: patchist-v1 · 24 devices · ~383 items · answer-tell audit clean (0 strong tells, 0 leaks)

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
