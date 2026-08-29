# patch·ist — Canonical Build Manifest
Generated: 2026-08-27

## Identity
- Build: full owned-gear roster — Eurorack (Make Noise, MI, 4ms, Moog semis, Utilities Row), pedal wing (Rooms, Chroma Console, Mood MkII, Bad Mood, Lost + Found, Reverse Mode C), portables (OP-1 Field, OP-Z, Dirtywave M8 Model:02) (formerly Patch Dojo; no version constant embedded in code)
- Canonical single-file: patchist.jsx — 6,345,950 bytes, 12,848 lines
- sha256: 57149893058b79579a249230640e0005a64f505df5c171f814f379e6ceb4ff25
- Storage key: patchist-v1 · 38 devices · 826 items (634 mc) · 38 field-manual chapters (expanded +89 rows/+49 gotchas) · anti-tell program: mechanical audits clean (0 strong tells, 0 leaks; longest-correct 40%) + 286 flagged distractors rewritten to match correct-option specificity/structure · Focus Mix + Walkthrough + progress Export/Import live · COVERAGE.md depth plan complete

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
