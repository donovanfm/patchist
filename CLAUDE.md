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

`python3 build.py` produces the site under `docs/` (served by GitHub Pages):

1. Decodes every entry of `patchist-assets.json` to a real file,
   `docs/assets/<name>-<hash8>.<ext>`, and substitutes those relative URLs
   for the `"__ASSET_*__"` placeholders (the old build inlined 3 MB of
   base64 into the JS, which made a 6.4 MB script block first paint).
2. Bundles the app with esbuild (`--jsx=automatic`, React + ReactDOM
   inlined, production mode) via the local npm devDependencies.
3. Writes `docs/index.html` with the bundle inline plus self-hosted
   `@font-face` rules (`docs/fonts/`, Space Grotesk + IBM Plex Mono latin
   subsets), PWA meta tags, `docs/manifest.webmanifest`, `docs/icons/`
   (rasterised from `tools/icon.svg` by `tools/make-icons.mjs`), and
   `docs/sw.js` — a generated service worker that precaches the shell,
   fonts and every panel image so the iOS home-screen app opens offline.
   The shell is fetched network-first so deploys show up on the next
   online launch. **The site makes zero external requests**; the smoke
   test fails if one appears.

`rebuild.py` still produces the canonical single-file `patchist.jsx` for
the artifact workflow; the site no longer uses it.

Run `npm install` once before the first build. Verify with
`node tools/shot-verify.mjs` (unsandboxed — headless Chrome; static-serves
`docs/` on localhost, asserts all device names render, every precached URL
resolves, the service worker activates, fonts load, and no console error
or external request occurs). Logic and content invariants:
`node tools/test-logic.mjs` (sandbox-safe). Session flows:
`node tools/shot-session.mjs`, `shot-walkthrough.mjs`, `shot-backup.mjs`.
