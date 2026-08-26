# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO) + Stages (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 2,682,177 bytes, 5,595 lines
- sha256: 405f0c71fa92376065bab7544e23a38a18ca56be113459f6d802064d10a321e1
- Storage key: patchist-v1 · 18 devices on home screen

## Split format (context-safe working files)
- patchist-code.jsx (~510 KB) — all app code/data; 18 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~2.2 MB) — 18 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
