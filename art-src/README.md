# 美術部素材來源

- 怪物 36 種、魔王 5 隻、職業立繪 4 張（法師已改畫成忍者，檔名先沿用 `mage`，另有一份 `ninja`）：AI 生成去背圖，英雄奇幻手繪風。
- 每張怪物圖是橫向 4 格：走路A、走路B（壓扁拉寬）、受傷（偏紅後仰）、死亡（變暗壓扁），由腳本從同一張圖做出來。
- 一般怪每格 192px，放 `public/assets/enemies/<id>.png`；魔王每格 256px，放 `public/assets/bosses/<id>.png`。路徑和 `enemies.json` 的 `sprite` 一致，不用改資料。
- 精英、守關者共用一般怪的圖，`atlas.js` 會加金色／紅色外光。
- 雲端環境連不到生圖網址，所以圖包要在本機跑 `python3 art-src/fetch.py` 解壓後再 commit。
