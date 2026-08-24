#!/usr/bin/env python3
"""Rebuild the single-file patch-dojo.jsx from patch-dojo-code.jsx + patch-dojo-assets.json.
Usage: python3 rebuild.py [output.jsx]   (default: patch-dojo.jsx)
"""
import json, sys

out = sys.argv[1] if len(sys.argv) > 1 else "patch-dojo.jsx"
code = open("patch-dojo-code.jsx", encoding="utf-8").read()
assets = json.load(open("patch-dojo-assets.json", encoding="utf-8"))

missing = []
for name, uri in assets.items():
    ph = f"__ASSET_{name}__"
    if ph not in code:
        missing.append(name)
    code = code.replace(ph, uri)
if missing:
    sys.exit(f"ERROR: placeholders not found in code: {missing}")
if "__ASSET_" in code:
    sys.exit("ERROR: unresolved __ASSET_ placeholders remain")
open(out, "w", encoding="utf-8").write(code)
print(f"rebuilt {out}: {len(code)} chars, {len(assets)} assets merged")
