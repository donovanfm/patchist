#!/usr/bin/env python3
"""Build the static site for patch·ist into docs/ (served by GitHub Pages).

Pipeline:
  1. Panel images from patchist-assets.json are written out as real files,
     docs/assets/<name>-<hash8>.<ext>, and the "__ASSET_<name>__" placeholders
     in patchist-code.jsx are replaced with those relative URLs. The old
     single-file build inlined 3 MB of images as base64 inside the JS, which
     meant a 6.4 MB script had to download and parse before the first paint
     (24 s on slow 4G) and gzip could barely help. Now the app shell is a
     fraction of that and images load lazily, cached by hash.
  2. esbuild bundles the app (React + ReactDOM inlined, automatic JSX
     runtime, minified) together with a small entry module that shims the
     app's async `window.storage` API onto localStorage.
  3. docs/index.html gets the bundle inline, plus self-hosted @font-face
     rules (docs/fonts/), PWA meta tags, a web-app manifest, and a service
     worker registration. docs/sw.js precaches the shell, fonts and every
     panel image so the home-screen app opens offline; index.html is fetched
     network-first so updates propagate on the next online launch.

The canonical single-file patchist.jsx (rebuild.py) is unchanged — it's the
artifact/claude.ai form, not what the site serves.

Usage: python3 build.py     (requires `npm install` once beforehand)
"""
import base64
import hashlib
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent
BUILD = ROOT / "build"
DOCS = ROOT / "docs"
ASSETS_DIR = DOCS / "assets"
ESBUILD = ROOT / "node_modules" / ".bin" / "esbuild"

# The storage shim ships as its own module and is the entry's FIRST import,
# so it installs before any app module body can touch window.storage.
STORAGE_SHIM = """\
// Async window.storage API (get/set/delete/list) backed by localStorage.
// Shape matches what the app expects: get() resolves to {key, value} or null.
window.storage = {
  async get(key) {
    const value = localStorage.getItem(key);
    return value === null ? null : { key, value };
  },
  async set(key, value) {
    localStorage.setItem(key, String(value));
    return { key, value: String(value) };
  },
  async delete(key) {
    const value = localStorage.getItem(key);
    localStorage.removeItem(key);
    return value === null ? null : { key, value };
  },
  async list(prefix) {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!prefix || k.startsWith(prefix)) keys.push(k);
    }
    return { keys };
  },
};
"""

ENTRY = """\
import "./storage-shim.js";
import { createRoot } from "react-dom/client";
import App from "./patchist.jsx";
createRoot(document.getElementById("root")).render(<App />);
"""

FONT_FACES = """\
  @font-face { font-family: 'Space Grotesk'; font-style: normal; font-weight: 300 700; font-display: swap;
    src: url('fonts/space-grotesk-var.woff2') format('woff2'); }
  @font-face { font-family: 'IBM Plex Mono'; font-style: normal; font-weight: 400; font-display: swap;
    src: url('fonts/ibm-plex-mono-400.woff2') format('woff2'); }
  @font-face { font-family: 'IBM Plex Mono'; font-style: normal; font-weight: 500; font-display: swap;
    src: url('fonts/ibm-plex-mono-500.woff2') format('woff2'); }
"""

HTML_TEMPLATE = """\
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>patch·ist</title>
<meta name="description" content="Learn your synth rig for real — spaced-repetition drills on the actual panels.">
<meta name="theme-color" content="#101318">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="patch·ist">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>
__FONT_FACES__
  html, body { margin: 0; padding: 0; background: #101318; color: #E9E4D6; }
  #root:empty::before {
    content: "patch·ist"; display: block; padding: 14px 18px; font: 700 19px/1.4 'Space Grotesk', system-ui, sans-serif;
    letter-spacing: 0.02em; opacity: .85;
  }
  #root:empty::after {
    content: "powering on…"; display: block; padding: 32px; text-align: center;
    font: 13px 'IBM Plex Mono', ui-monospace, monospace; color: #8B93A1;
  }
</style>
</head>
<body>
<div id="root"></div>
<script>
__BUNDLE__
</script>
<script>
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
</script>
</body>
</html>
"""

MANIFEST = {
    "name": "patch·ist",
    "short_name": "patch·ist",
    "description": "Learn your synth rig for real — spaced-repetition drills on the actual panels.",
    "start_url": "./",
    "scope": "./",
    "display": "standalone",
    "background_color": "#101318",
    "theme_color": "#101318",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
    ],
}

# Network-first for the shell (so a deploy shows up on the next online
# launch, and offline falls back to the cached copy); cache-first for hashed
# assets and fonts, which never change under the same name. The cache name
# carries the build hash so an old precache is swept on activate.
SW_TEMPLATE = """\
// Generated by build.py — do not edit by hand.
const CACHE = "patchist-__HASH__";
const PRECACHE = __PRECACHE__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isShell = url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  if (isShell) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("./", copy));
        return res;
      }).catch(() => caches.match("./"))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
"""

MIME_EXT = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/svg+xml": "svg"}


def run(cmd, **kw):
    print("+", " ".join(str(c) for c in cmd))
    subprocess.run(cmd, check=True, cwd=ROOT, **kw)


def write_assets():
    """Decode every data URI to docs/assets/<name>-<hash8>.<ext>; return
    {placeholder_name: relative_url}. Stale files from earlier builds are
    removed so the directory mirrors the current asset set exactly."""
    assets = json.loads((ROOT / "patchist-assets.json").read_text(encoding="utf-8"))
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    urls = {}
    keep = set()
    for name, uri in assets.items():
        m = re.match(r"data:([\w/+.-]+);base64,(.*)$", uri, re.S)
        if not m:
            sys.exit(f"asset {name}: not a base64 data URI")
        mime, b64 = m.group(1), m.group(2)
        raw = base64.b64decode(b64)
        ext = MIME_EXT.get(mime)
        if not ext:
            sys.exit(f"asset {name}: unsupported mime {mime}")
        fname = f"{name}-{hashlib.sha256(raw).hexdigest()[:8]}.{ext}"
        path = ASSETS_DIR / fname
        if not path.exists():
            path.write_bytes(raw)
        keep.add(fname)
        urls[name] = f"assets/{fname}"
    for old in ASSETS_DIR.iterdir():
        if old.name not in keep:
            old.unlink()
    return urls


def code_with_asset_urls(urls):
    code = (ROOT / "patchist-code.jsx").read_text(encoding="utf-8")
    def sub(m):
        name = m.group(1)
        if name not in urls:
            sys.exit(f"placeholder __ASSET_{name}__ has no entry in patchist-assets.json")
        return f'"{urls[name]}"'
    code, n = re.subn(r'"__ASSET_([A-Za-z0-9_]+)__"', sub, code)
    leftover = re.findall(r"__ASSET_[A-Za-z0-9_]+__", code)
    if leftover:
        sys.exit(f"unresolved placeholders: {leftover}")
    print(f"resolved {n} asset placeholders to files under docs/assets/")
    return code


def main():
    if not ESBUILD.exists():
        sys.exit("esbuild not found — run `npm install` first")

    BUILD.mkdir(exist_ok=True)
    urls = write_assets()
    (BUILD / "patchist.jsx").write_text(code_with_asset_urls(urls), encoding="utf-8")
    (BUILD / "storage-shim.js").write_text(STORAGE_SHIM, encoding="utf-8")
    (BUILD / "entry.jsx").write_text(ENTRY, encoding="utf-8")

    run([
        str(ESBUILD), str(BUILD / "entry.jsx"),
        "--bundle", "--minify",
        "--jsx=automatic",
        "--define:process.env.NODE_ENV=\"production\"",
        "--target=es2020",
        f"--outfile={BUILD / 'app.js'}",
    ])

    bundle = (BUILD / "app.js").read_text(encoding="utf-8")
    # A literal "</script>" inside the JS would terminate the inline script
    # tag early; "<\/script" is an equivalent escape inside JS strings.
    bundle = bundle.replace("</script", "<\\/script")

    DOCS.mkdir(exist_ok=True)
    html = HTML_TEMPLATE.replace("__FONT_FACES__", FONT_FACES).replace("__BUNDLE__", bundle)
    out = DOCS / "index.html"
    out.write_text(html, encoding="utf-8")

    (DOCS / "manifest.webmanifest").write_text(json.dumps(MANIFEST, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    fonts = sorted(p.name for p in (DOCS / "fonts").glob("*.woff2"))
    icons = sorted(p.name for p in (DOCS / "icons").glob("*.png"))
    precache = ["./", "manifest.webmanifest"] + [f"fonts/{f}" for f in fonts] + [f"icons/{i}" for i in icons] + sorted(urls.values())
    build_hash = hashlib.sha256(html.encode("utf-8") + json.dumps(precache).encode()).hexdigest()[:12]
    sw = SW_TEMPLATE.replace("__HASH__", build_hash).replace("__PRECACHE__", json.dumps(precache, indent=2))
    (DOCS / "sw.js").write_text(sw, encoding="utf-8")

    total_assets = sum((ASSETS_DIR / pathlib.Path(u).name).stat().st_size for u in urls.values())
    print(f"wrote {out}: {out.stat().st_size:,} bytes (shell) · {len(urls)} panel images: {total_assets:,} bytes · sw.js precaches {len(precache)} URLs")


if __name__ == "__main__":
    main()
