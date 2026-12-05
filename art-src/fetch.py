#!/usr/bin/env python3
"""美術部交圖工具：把 art-src/manifest.json 列的圖包（zip）下載並解壓到 repo 根目錄（內容是 public/assets/...）。
雲端環境下載不到 AI 生圖的網址，所以由本機跑這支，再 git push。"""
import json, os, urllib.request, zipfile, io
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = json.load(open(os.path.join(root, 'art-src', 'manifest.json')))
for url in m['zips']:
    print('下載', url.rsplit('/', 1)[-1])
    data = urllib.request.urlopen(url).read()
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        names = [n for n in z.namelist() if n.startswith('public/assets/') and '..' not in n]
        for n in names: z.extract(n, root)
    print(f'  解壓 {len(names)} 個檔案')
