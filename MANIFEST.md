# Patch Dojo — Canonical Build Manifest
Generated: 2026-08-24

## Identity
- Build: "Generative Pack" (v11 per session records; no version constant embedded in code)
- Canonical single-file: patch-dojo.jsx — 1,554,454 bytes, 4,568 lines
- sha256: 0b0bedc7d1a4221f42b83b6f431e267759c4ebdd0050f1485e324cbcede0198d
- Storage key: patchdojo-v2 · 12 devices on home screen

## Split format (context-safe working files)
- patch-dojo-code.jsx (340 KB) — all app code/data; 12 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patch-dojo-assets.json (1.2 MB) — 12 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patch-dojo.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patch-dojo-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patch-dojo.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
