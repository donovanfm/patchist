#!/usr/bin/env python3
"""Build the self-contained static site for Patch Dojo.

Pipeline: rebuild.py merges patch-dojo-code.jsx + patch-dojo-assets.json into
build/patch-dojo.jsx, then esbuild bundles it (React + ReactDOM inlined,
automatic JSX runtime, minified production build) together with a small entry
module that shims the app's async `window.storage` API onto localStorage.
The bundle is inlined into a single docs/index.html with zero external
requests, ready for GitHub Pages.

Usage: python3 build.py     (requires `npm install` once beforehand)
"""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent
BUILD = ROOT / "build"
DOCS = ROOT / "docs"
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
import App from "./patch-dojo.jsx";
createRoot(document.getElementById("root")).render(<App />);
"""

HTML_TEMPLATE = """\
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Patch Dojo</title>
<link rel="icon" href="data:,">
<style>
  html, body { margin: 0; padding: 0; background: #101318; }
</style>
</head>
<body>
<div id="root"></div>
<script>
__BUNDLE__
</script>
</body>
</html>
"""


def run(cmd, **kw):
    print("+", " ".join(str(c) for c in cmd))
    subprocess.run(cmd, check=True, cwd=ROOT, **kw)


def main():
    if not ESBUILD.exists():
        sys.exit("esbuild not found — run `npm install` first")

    BUILD.mkdir(exist_ok=True)
    run([sys.executable, "rebuild.py", str(BUILD / "patch-dojo.jsx")])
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
    out = DOCS / "index.html"
    out.write_text(HTML_TEMPLATE.replace("__BUNDLE__", bundle), encoding="utf-8")
    print(f"wrote {out}: {out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
