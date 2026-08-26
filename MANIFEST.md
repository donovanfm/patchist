# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb) + Stages (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 3,139,142 bytes, 5,936 lines
- sha256: cfb857155e6208fc1b7562b970b0c88a88baf9a93b09e9eebf383d2ff8f50809
- Storage key: patchist-v1 · 20 devices on home screen

## Split format (context-safe working files)
- patchist-code.jsx (~560 KB) — all app code/data; 20 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~2.6 MB) — 20 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
