# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: full owned-gear roster — Eurorack (Make Noise, MI, 4ms, Moog semis, Utilities Row), pedal wing (Rooms, Chroma Console, Mood MkII, Bad Mood, Lost + Found, Reverse Mode C), portables (OP-1 Field, OP-Z, Dirtywave M8 Model:02) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 6,474,303 bytes, 14,920 lines
- sha256: 32c5b7c783ffdd8e22da61f2bd275a35ecb73b70dbb29fd0afef16b1908777a0
- Storage key: patchist-v1 · 38 devices · 1,085 items (703 mc · 188 locate · 167 recall · 15 judgment · 12 chain) · 38 field-manual chapters · items in manual-tour order per device (Walkthrough) · anti-tell audits clean (0 strong tells) · Focus Mix + Walkthrough + Export/Import live · site build (build.py) splits panel images to docs/assets/, self-hosts fonts, ships a manifest + service worker (offline-capable PWA); rebuild.py still produces this canonical file for the artifact workflow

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
