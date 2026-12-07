# 美術部素材來源

- 怪物 36 種、魔王 5 隻、職業立繪 4 張（法師已改畫成忍者，檔名先沿用 `mage`，另有一份 `ninja`）：AI 生成去背圖，英雄奇幻手繪風。
- 每張怪物圖是橫向 4 格：走路A、走路B（壓扁拉寬）、受傷（偏紅後仰）、死亡（變暗壓扁），由腳本從同一張圖做出來。
- 一般怪每格 192px，放 `public/assets/enemies/<id>.png`；魔王每格 256px，放 `public/assets/bosses/<id>.png`。路徑和 `enemies.json` 的 `sprite` 一致，不用改資料。
- 精英、守關者共用一般怪的圖，`atlas.js` 會加金色／紅色外光。
- 雲端環境連不到生圖網址，所以圖包要在本機跑 `python3 art-src/fetch.py` 解壓後再 commit。
- 技能特效圖集 `public/assets/fx/fx.png`（4×3 格，每格 256px，加亮混合）：0 靈火球、1 落雷、2 風刃、3 冰刺、4 隕石、5 裂縫、6 命中閃光、7 鼻涕彈、8 敵方彈、9 忍術地印、10 聖光環（牧師，從上往下看的金白光圈）、11 聖光矛。玩家特效用藍、青、紫，紅色只給敵方。
- 牧師（v3.7）：
  - 立繪 `public/assets/classes/priest.webp`
  - 卡片圖示 `public/assets/cards/<卡片 id>.webp`（128px 去背）：priest_radiance、priest_mend、priest_smite、priest_sanctuary、priest_aegis、priest_devotion、evo_divine_judgement、evo_holy_sanctum、stat_leech、stat_regen
  - 掉落物 `public/assets/items/drumstick.png`（小雞腿，回 20）、`drumstick_big.png`（大雞腿，回 50，帶金光）
  - 裝備圖示 `public/assets/equipment/<裝備 id>.webp`：w_censer、w_censer_sun
  - 手勢教學 `public/assets/tutorial/pray.webp`（雙手合十）、`pray_push.webp`（合十後往前推，聖光矛）
- 之後其他卡片、裝備、手勢圖都照同一個命名規則：資料夾＋資料表裡的 id。

## 大招特效事件（四職業大招，2026-12-07）

畫面端（src/render/view.js `ult()`）訂閱 `fx:ult`。sim 送事件時帶上實際數值，畫面就會照著畫；
如果 sim 只送 `skill:cast`，畫面會用下表的預設值自己演出（鼻屎落點此時是隨機的，跟傷害位置對不上，所以正式版請送 fx:ult）。

| 技能 id | HUD 圖示 | fx:ult 欄位（括號＝預設） | 演出 |
|---|---|---|---|
| dimension_sever 次元斷界 | 🌌 | x, z（玩家）, yaw（玩家朝向）, r（14）, slash：0＝第一刀「＋」、1＝第二刀「×」 | 每刀送一次。四條紫色裂縫從身邊往外裂開＋直立光幕＋紫色粒子；第一刀有衝擊畫格 |
| booger_barrage 鼻屎流星雨 | 🤧 | r（12）, drops：[{x, z, delay 秒, r 爆炸半徑(2.6)}] ×20 | 一次送全部落點。落點先出綠圈，巨大鼻屎（有表情）旋轉落下，落地壓扁彈跳、噴綠色黏液、跳「噗！」「啵！」字 |
| sun_arrow 天弓貫日 | 🌞 | x, z, yaw, w（5）, len（60） | 送出後 0.25 秒聚光再射出（傷害建議同樣延後 0.25 秒）。地面金色光帶＋一串光球往前衝、火花、衝擊畫格 |
| angel_descent 天使降臨 | 👼 | life（6）, r（8） | 天使虛影從天而降，停在前上方 14 公尺處（第一人稱看不到身後，所以放前面）；腳下金色聖光陣跟著玩家、落羽、光柱，持續 life 秒 |

HUD 圖示跟隕石 ☄️ 一樣是 emoji，直接填在技能資料的 icon 欄位。
