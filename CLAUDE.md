# patch·ist

A single-file React learning app for hardware synth panels (Moog Matriarch,
Make Noise Maths, Hologram Microcosm, and nine more devices), live at
https://patch.ist (GitHub Pages + a CNAME in `docs/`). Formerly named
"Patch Dojo" — some session records may use the old name. The canonical
artifact is one large `patchist.jsx` (~1.5 MB), but that file is **never
checked in or edited directly** — it is split into two working files to keep
context windows and diffs manageable.

## The split/rebuild convention

- [patchist-code.jsx](patchist-code.jsx) (~340 KB) — **all app code and
  data**. This is the ONLY file you edit. The 12 base64 panel images are
  replaced by string placeholders of the form `"__ASSET_<name>__"`, so the
  file still parses cleanly under esbuild.
- [patchist-assets.json](patchist-assets.json) (~1.2 MB) — the 12 base64
  data URIs, keyed by placeholder name. Treat as opaque; never open or edit
  it (it will flood your context window).
- [rebuild.py](rebuild.py) — merges the two back into the canonical
  `patchist.jsx` (`python3 rebuild.py [output.jsx]`). The merge is
  byte-identical to the original single file and errors out if any
  placeholder is missing or unresolved.
- [split.py](split.py) — the reverse: regenerates the split pair from a
  canonical single file. Only needed if a new asset is ever added.

Rules that follow from this:

1. **Edits happen only in `patchist-code.jsx`.** Never edit a rebuilt
   `patchist.jsx` — it is a build product and is gitignored.
2. Never read `patchist-assets.json` or a rebuilt `patchist.jsx` into
   context; they are almost entirely base64.
3. New images go into the assets JSON via `split.py`'s placeholder scheme,
   not inline in the code file.

## Persistence

The app persists progress through `window.storage` — an **async** key/value
API (claude.ai artifact style): `get(key)` resolves to `{ key, value }` or
null, plus `set`, `delete`, and `list`. The storage key is **`patchist-v1`**.
Do not rename the key; users' spaced-repetition progress lives under it.
(The pre-launch `patchdojo-*` keys were deliberately abandoned in the
rebrand — no migration exists or is needed.) In the static build,
[build.py](build.py) shims this API onto `localStorage` before the app loads.

## Building the static site

`python3 build.py` produces a fully self-contained `docs/index.html`
(served by GitHub Pages from `docs/`):

1. Runs `rebuild.py` → `build/patchist.jsx` (gitignored intermediate).
2. Bundles it with esbuild (`--jsx=automatic`, React + ReactDOM inlined,
   production mode) via the local npm devDependencies.
3. Inlines the bundle plus the `window.storage` → `localStorage` shim into
   a single HTML file with no external requests.

Run `npm install` once before the first build. Verify a build with
`node tools/shot-verify.mjs` (must run unsandboxed — headless Chrome; it
serves `docs/` on localhost, asserts the 12 device names render, and fails
on any console error).
