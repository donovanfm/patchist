# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega; formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 2,137,401 bytes, 5,095 lines
- sha256: 081c580f1f04d31617aa7369f52a65f1b33e79896f6615898bd5ceb761e8188c
- Storage key: patchist-v1 · 15 devices on home screen

## Split format (context-safe working files)
- patchist-code.jsx (~410 KB) — all app code/data; 15 image placeholders "__ASSET_<name>__"; parses clean under esbuild
- patchist-assets.json (~1.7 MB) — 15 base64 panel images keyed by placeholder name
- rebuild.py — merges the two back into patchist.jsx (verified byte-identical via cmp)
- split.py — regenerates the split from a canonical single file

## Workflow for future sessions
1. Upload this zip (never the raw .jsx — it floods the context window).
2. Claude unzips, edits patchist-code.jsx only; assets stay untouched on disk.
3. `python3 rebuild.py` → full patchist.jsx; verify sha256 changes are intentional.
4. Re-run split.py on the new canonical file and re-zip as the next bundle.
