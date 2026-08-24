#!/usr/bin/env python3
"""Split patch-dojo.jsx into code (placeholders) + assets (base64 data URIs).
Placeholders are valid string literals: "__ASSET_<NAME>__", so the code file
still parses. rebuild.py reverses the process byte-identically.
"""
import json, re, sys

SRC = "patch-dojo.jsx"
CODE_OUT = "patch-dojo-code.jsx"
ASSETS_OUT = "patch-dojo-assets.json"

text = open(SRC, encoding="utf-8").read()
lines = text.split("\n")

# Regex for a double-quoted data URI string (no escaped quotes expected in base64)
DATA_RE = re.compile(r'"(data:image/[a-z]+;base64,[A-Za-z0-9+/=]+)"')

assets = {}
used = set()

def asset_name(line_idx, line):
    # const IMG_FOO = "...": use FOO
    m = re.match(r'\s*const\s+IMG_([A-Z0-9_]+)\s*=', line)
    if m:
        base = m.group(1).lower()
    else:
        # inline src: look back up to 40 lines for the nearest id: "..."
        base = None
        for j in range(line_idx, max(-1, line_idx - 40), -1):
            m2 = re.search(r'\bid:\s*"([a-zA-Z0-9_-]+)"', lines[j])
            if m2:
                base = m2.group(1)
                break
        if base is None:
            base = f"line{line_idx+1}"
    name = base
    n = 2
    while name in used:
        name = f"{base}_{n}"
        n += 1
    used.add(name)
    return name

count = 0
for i, line in enumerate(lines):
    matches = list(DATA_RE.finditer(line))
    if not matches:
        continue
    new_line = line
    for m in matches:
        name = asset_name(i, line)
        assets[name] = m.group(1)
        new_line = new_line.replace('"' + m.group(1) + '"', f'"__ASSET_{name}__"', 1)
        count += 1
    lines[i] = new_line

open(CODE_OUT, "w", encoding="utf-8").write("\n".join(lines))
open(ASSETS_OUT, "w", encoding="utf-8").write(json.dumps(assets, indent=0))
sizes = {k: len(v) for k, v in assets.items()}
print(f"extracted {count} assets:")
for k, s in sorted(sizes.items(), key=lambda kv: -kv[1]):
    print(f"  {k}: {s//1024} KB")
