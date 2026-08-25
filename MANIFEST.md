# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 1,554,217 bytes, 4,561 lines
- sha256: 2be71a6508f074d909a2c9bfb8f63f408a62e6b274fd607175c2f3f894347750
- Storage key: patchist-v1 · 12 devices on home screen

## Split format (context-safe working files)
- patchist-code.jsx (340 KB) — all app code/data; 12 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (1.2 MB) — 12 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
