#!/usr/bin/env python3
"""Download every URL in art-src/manifest.json into art-src/raw/<name>.png (skips files already present)."""
import json, os, urllib.request, sys
here = os.path.dirname(os.path.abspath(__file__))
m = json.load(open(os.path.join(here, 'manifest.json')))
os.makedirs(os.path.join(here, 'raw'), exist_ok=True)
ok = fail = 0
for name, url in m['files'].items():
    out = os.path.join(here, 'raw', name + '.png')
    if os.path.exists(out) and os.path.getsize(out) > 0: continue
    try:
        urllib.request.urlretrieve(url, out); ok += 1; print('ok', name)
    except Exception as e:
        fail += 1; print('FAIL', name, e, file=sys.stderr)
print(f'downloaded {ok}, failed {fail}')
