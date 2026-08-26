# patch·ist — Canonical Build Manifest
Generated: 2026-08-25

## Identity
- Build: "Generative Pack" + patch·ist rebrand + Make Noise wing (Mimeophon, Morphagene, Strega, René, DPO, QPAS, Erbe-Verb, Tempi) + MI additions (Stages, Tides) (formerly Patch Dojo; v12 per session records; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 3,472,593 bytes, 6,710 lines
- sha256: 34c0c0b68f5ef0c58d2edb327978993ee92fc7dde1ec41085157b75ff4ae137a
- Storage key: patchist-v1 · 22 devices · 361 items (331 device + 30 combo) after the 2026-08-26 deepening pass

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
