# 《👌👌👌》程式架構說明（程式架構部）

給所有部門看的接口文件。原則：**各部門只透過「指令事件」「遊戲事件」「資料表 JSON」交接**，不直接改別人的模組。

## 1. 四層架構

```
 ┌────────────── 輸入層 ──────────────┐
 │ 鍵盤滑鼠 src/input/keyboard.js        │
 │ 手勢     src/gesture/（手勢互動部）    │──► 指令匯流排 src/input/commandBus.js
 │ 機器人   src/sim/bot.js（測試用）       │        │  {type:'move'|'cast'|'choose'|…}
 └────────────────────────────────────┘        ▼
                                   src/main.js（唯一把指令交給遊戲層的地方）
                                               │
 ┌─────────── 遊戲層 ───────────┐               ▼
 │ 邏輯 src/sim/   （純 JS，不碰 Three.js/DOM，node 可整局模擬） │──► 遊戲事件 sim.bus（enemy:die、skill:cast…）
 │ 畫面 src/render/（Three.js，只讀 sim、訂閱事件演出）          │        │
 └──────────────────────────────┘               ▼
 ┌──── UI 層 src/ui/（HUD、城鎮、選卡、結算）＋ 局外 src/meta/（存檔、天賦、裝備） ────┐
 └──────────────────────────────────────────────────────────────┘
 資料層 public/data/*.json（設計部、關卡部、劇情部改這裡就生效）→ src/data/loader.js
```

| 資料夾 | 負責部門 | 說明 |
|---|---|---|
| `src/core/` | 程式架構部 | 事件匯流排、物件池、可重現亂數、修正器計算 |
| `src/input/` | 程式架構部 | 指令匯流排、鍵盤滑鼠 |
| `src/gesture/` | 手勢互動部 | MediaPipe、結印、彈指、拉弓、裂縫判定；輸出指令 |
| `src/sim/` | 程式架構部（數值由設計部） | 戰鬥、怪物 AI、技能、波次導演、技能卡、升級、寶箱 |
| `src/render/` | 程式架構部（素材由美術部） | 場景、看板怪物、特效 |
| `src/ui/` | UI／UX 部（目前為程式部暫定版） | HUD、城鎮、選卡、暫停、結算 |
| `src/meta/` | 程式架構部 | localStorage 存檔、局外成長 |
| `public/data/` | 設計部、關卡部、劇情部 | 所有數值與內容 |
| `public/assets/` | 美術部、音效部 | 圖片、音效 |
| `public/legacy/` | — | 舊版原型（手勢魔法 v9），線上網址 `/legacy/` 可玩 |
| `tests/` | 測試部 | `tests/unit`（vitest）、`tests/e2e`（Playwright） |

## 2. 指令事件（輸入層 → 遊戲層）

鍵盤、手勢、機器人都輸出同一種形狀，`commandBus.emit(cmd)`。遊戲層不知道指令從哪來，所以 WASD 走位加右手結印可以混用。

| type | 欄位 | 說明 |
|---|---|---|
| `move` | `forward`, `strafe`, `turn`（-1..1）, `source` | 持續狀態，每 frame 送一次；多個來源相加。**150ms** 沒更新視為放開（手勢部：手離開畫面時請主動送一次 `forward:0`）。`turn`（-2..2，超出會被截斷）是**轉向速率**，正值＝向右，乘上職業轉向速度與設定的轉向倍率；適合搖桿式輸入 |
| `look` | `dyaw`（弧度，正值＝向右） | **位移式轉向**：直接加到視角上、不受轉向速度限制。滑鼠右鍵拖曳、手腕角度變化這類「移動多少就轉多少」的輸入用這個 |
| `aim` | `x`, `y`（畫面正規化 0..1） | 準心位置 |
| `cast` | `skill`, `aim?:{x,y}`, `power?:0..1`, `path?:[{x,y}]`, `source`, `repeat?`, `t` | 施放主動招。`source:'gesture'` 會吃 `gesture_damage_bonus`；`config.keyboard_cast_lock` 只限制 `source:'keyboard'` 的法師。冷卻剩 0.2 秒內的施放會先排隊、好了自動放。`repeat:true`（按住連發）還不能放時安靜略過，不會跳「冷卻中」。`aim` 省略＝自動瞄準（前方扇形最近的怪）。`path` 是魔劍士裂縫的畫面座標折線。也可直接給世界座標 `target:{x,z}`（機器人用） |
| `charge` | `skill`, `power?`, `path?`, `index?` | 蓄力／結印／畫線進度，只給 HUD 顯示。`skill:'choose'` + `index` + `power` ＝手勢選卡停留進度 |
| `choose` | `index`（1..n）, `at?`（performance.now 毫秒） | 升級選卡。**防誤觸鎖**：選卡畫面打開後 450ms 內收到的 `choose`（不論鍵盤、滑鼠、手勢）一律忽略 |
| `pause` / `resume` | `reason?` | 暫停（手勢部：雙手離開畫面 2 秒送 `pause`） |
| `dodge` | — | 閃避衝刺（鍵盤 Shift、左手 👍） |
| `interact` | — | 互動（保留，左手 👎） |
| `select` | `skill` | 鍵盤專用：1–4 切換法師目前的招式（只影響 HUD 與左鍵施放哪招） |

招式 id：`fire` `lightning` `wind` `ice` `meteor`（法師）、`rift`（魔劍士）、`booger`（流氓）、`arrow`（弓箭手）。職業 id：`mage` `sword` `rogue` `archer`。

### 手勢模組介面（手勢互動部實作 `src/gesture/index.js`）

```js
const g = createGestureInput({ onCommand, screen })   // onCommand = cmd => commandBus.emit(cmd)
await g.start(videoEl)   // 失敗 throw → main.js 自動退回鍵盤
g.update(nowMs)          // 每畫面 frame 一次；辨識自己節流 30Hz
g.setClass(id); g.setMoveMode('proto' | 'joystick'); g.stop(); g.state
```
`main.js` 用 `import.meta.glob('./gesture/index.js')` 載入：檔案還不存在時城鎮的「攝影機手勢」按鈕會停用，不會建置失敗。

## 3. 遊戲事件（sim.bus，遊戲層 → 畫面／UI／音效）

音效部只要訂閱這些事件就能掛音效，不用改戰鬥程式。

| 事件 | 內容 |
|---|---|
| `skill:cast` / `skill:notready` / `skill:invalid` | 施放成功 / 冷卻或能量不足 / 沒有這招 |
| `enemy:spawn` / `enemy:hit` / `enemy:die` | `{id,type,x,y,z,amount,crit,skill,elite,boss}` |
| `enemy:shoot` / `enemy:windup` | 遠程怪射擊、衝撞怪蓄力（背後來襲音效提示用） |
| `elite:spawn` / `boss:spawn` / `boss:attack` | 精英、魔王出現與招式 |
| `player:hurt` / `player:levelup` / `player:revive` / `player:dodge` / `player:stats` | `hurt` 帶 `fromX/fromZ` 給受擊方向 |
| `gem:pickup` / `chest:open` | `chest:open` 帶 `evolution` 或 `item` 與 `gold` |
| `choice:open` / `choice:made` | 升級選卡開／關 |
| `event:spawn` / `event:altar` | 地圖事件（祭壇） |
| `zone:spawn` / `zone:end` | 區域（`kind:'hazard'` 是魔王技能預警圈：`delay` 秒後落下） |
| `boss:defeated` | 魔王倒下，2.5 秒勝利演出後才 `run:end` |
| `fx:nova` | 自動技能新星爆發 |
| `fx:explode` / `fx:lightning` / `fx:ice` / `fx:rift` / `fx:meteor_warn` | 特效演出用 |
| `game:pause` / `game:resume` / `run:end` | `run:end` 帶完整結算 |

## 4. 資料表（public/data/*.json）

每檔頂層 `{"schemaVersion":1, ...}`。單位：距離公尺、時間秒、傷害整數 HP、百分比用小數。id 英文 snake_case，顯示文字放 `name`/`desc`。
**欄位以設計部的 `docs/DATA_SCHEMA.md` 為準**（目前是 v1.1）。程式不直接吃設計格式，而是經過 `src/data/loader.js` 的 `normalize()` 轉接層轉成內部格式，所以設計部改欄位名時只需要改轉接層一處：
- 卡片 `levels[i]` 是「升到第 i+1 級**新增**的修正器」→ 轉接層轉成累積值放 `levels`，原始的放 `levelsRaw`（選卡畫面顯示「下一級：…」用）。
- 數值別名：`crit→crit_chance`、`revives→revive`、`choices_per_level→extra_choices`、`energy_cost→energy`、`projectiles→count`、`tick→hit_interval`、`orbit_radius→radius`、`rot_speed→speed`、`strikes→count`。
- 怪物碰撞半徑＝`radius×0.6`（魔王 ×0.55），畫面大小＝`radius×1.3`。
- 副本依 `waves.json` 的順序用 `stage.next` 串成解鎖鏈；職業 `unlock` 填副本 id，通關即解鎖。
- 裝備欄 `{id:'accessory', count:2}` 展開成 `accessory1`、`accessory2`。掉落的裝備把「當下擲出的實際數值」整筆存進存檔背包。
- 不認識的數值名稱會在主控台警告一次（`data.warnings`）。

| 檔案 | 內容 | 程式讀取處 |
|---|---|---|
| `config.json` | `run_duration` `max_enemies` `arena_radius` `spawn_distance` `spawn_front_ratio` `pickup_radius` `gem_magnet_speed` `meteor_energy` `player{}` `slots{}` `cards_per_choice` `chest_gold` | `sim.js` |
| `classes.json` | 職業 `base` 屬性、`skills[]{id,name,icon,key,stats{}}` | `sim.js`、`skills/active.js` |
| `cards.json` | `cards[]`（`skill_mod`/`auto`/`stat`）、`evolutions[]` | `sim/cards.js` |
| `enemies.json` | `hp speed damage size radius xp behavior(chase|ranged|charger|boss) fly elite boss sprite` | `sim.js`、`enemyAI.js`、`render/atlas.js` |
| `waves.json` | `stages{ id: {name,duration,theme,unlocks?,events[]} }` | `sim/director.js` |
| `progression.json` | `xp_curve`、`run_rewards`、`account_xp_curve` | `sim/cards.js`、`meta/meta.js` |
| `talents.json` / `equipment.json` | 天賦樹、裝備 | `meta/meta.js` |
| `story.json` | 關前對白等 | `main.js`（開場提示） |

### 修正器（卡片、天賦、裝備詞綴共用）

```json
{ "stat": "damage", "op": "add" | "mul" | "set", "value": 0.1, "target": "fire" }
```
- 計算：`(base + Σadd) × (1 + Σmul)`，有 `set` 則最後覆蓋。`target` 省略＝全域（查任何招式的同名數值都會套）。
- 程式內部的 `levels[n-1]` 是**該等級的完整修正器組**（轉接層已從設計格式的「每級新增」累加好）。
- 會改變行為的旗標也用修正器：`{"stat":"split_count","op":"set","value":3,"target":"fire"}`，招式程式讀最終數值。
- 招式目前會讀的數值：fire `damage cooldown radius speed split_count burn`、lightning `damage cooldown radius chain`、wind `damage cooldown width speed pierce count`、ice `damage cooldown width freeze duration`、meteor `damage radius energy`、rift `damage cooldown width max_length`、booger `damage cooldown radius speed`、arrow `damage cooldown speed charge_time pierce_full radius`。
- 玩家數值：`max_hp move_speed turn_speed pickup_radius crit_chance crit_damage regen armor xp_gain revive extra_choices`。
- 自動技能 `weapon.behavior`：`orbit`（`damage count radius speed hit_interval size`）、`aura`（`damage radius hit_interval slow`）、`homing`（`damage cooldown count speed`）、`storm`（`damage cooldown count radius range`）。

### 已實作／尚未實作的數值（2026-12 v1.1）

`src/data/loader.js` 匯出 `KNOWN_STATS`（設計表裡出現過的 101 個）與 `IMPLEMENTED_STATS`（程式真的會讀的 49 個）。**尚未實作**、目前填了不會有效果的：
- 魔劍士：`parry_window counter_damage pull collapse_damage mirror_slash echo_count echo_damage wave_damage wave_count lifesteal_per_hit linger_*`
- 流氓：`mine_time mine_max always_mine mine_chain poison_* bounce big_every big_mult`
- 弓箭手：`draw_time_max full_charge_hold full_charge_crit all_full_charge scatter_damage scatter_on_partial scatter_recursive mark_amp mark_spread rain_* fan_deg homing`
- 法師進化／其他：`fire_trail wind_reflect_ice shatter_damage seal_hold_time overheal_to_damage reroll cheat_death gem_burst charges return`
- 魔王技能依名稱分類（summon/split、slam、rain、line、ring/orbs、wave、charge/dive），其他名稱的技能暫時略過。

### 波次事件

```json
{ "t": [20, 90], "enemy": "slime", "rate": 2.6, "hpMul": 1.0, "pattern": "front_arc" | "ring" | "burst" }
{ "t": 88,  "type": "elite", "enemy": "elite_golem", "hpMul": 1.4 }
{ "t": 210, "type": "boss",  "enemy": "slime_king" }
{ "t": 168, "type": "event", "kind": "altar" }
```
`front_arc`：`spawn_front_ratio`（預設 7 成）從前方 ±60° 生成，其餘四周。同時在場上限 `max_enemies`（精英、魔王不受限）。有 boss 的關卡打倒魔王才通關；沒有 boss 的關卡撐到 `duration` 即勝利。怪物血量另外隨時間 `×(1 + 秒數/600)`。

### 美術替換（美術部）

`enemies.json` 加 `"sprite": { "src": "assets/enemies/slime.png", "frames": 4 }`：橫向 4 格正方形去背 PNG（走路A、走路B、受傷、死亡），放 `public/assets/enemies/`。沒有 `sprite` 就用程式畫的暫定圖。圖集格子 128px，載入時自動縮放。

## 5. 效能預算與做法

- 怪物：一個 `InstancedMesh` 看板畫完全部怪（1 draw call），腳下假陰影也是 1 個；寶石、投射物光點各 1 個。
- 物件池：怪物、投射物、寶石、區域、粒子（上限 500）、一次性特效網格全部預先配置。
- 空間格子 `sim/spatial.js`：碰撞與範圍傷害只查附近格子。
- 內部解析度上限 1280×720、像素比 1、霧 22–62 公尺、不開即時陰影、場景約 1.5 萬三角形。
- 實測：150 隻怪＋四種自動技能滿級，遊戲邏輯平均每步 0.2ms（node）；瀏覽器 draw call 約 26、不隨怪物數量增加。

## 6. 開發與測試

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # 單元測試＋整局模擬（node，1 秒內跑完 3 局）
npm run build && npm run test:e2e   # 瀏覽器整局（鍵盤操作、6 倍速自動玩到結算、150 隻怪）
npm run sim -- mage prologue 1      # 無畫面跑一局，印出升級時間點、最長空檔（設計部調數值用）
```

網址參數：`?autostart=1` `?class=mage` `?stage=prologue` `?seed=123` `?speed=4` `?autoplay=1` `?stress=150` `?debug=1` `?unlockall=1`。
除錯：`window.__game`（sim、view、perf）、`window.__lastResult`（上一局結算＋效能）。

## 7. 部署

`.github/workflows/deploy.yml`：push 到 `main` 自動跑測試、建置、發佈到 GitHub Pages（需在 repo Settings → Pages → Source 選 **GitHub Actions**，只要設定一次）。舊版原型在 `/legacy/`。

## 第四輪新增（v2.0 資料、審查第三輪修正）

**指令（commandBus）**
- `{ type: 'reroll' }`：選卡畫面重抽（每局 1 次＋天賦／裝備的 `reroll`）。鍵盤是選卡時按 R。手勢部若要支援，在選卡選單送這個指令即可，一樣受 600ms 防誤觸保護。
- `{ type: 'look', dyaw, fade: true }`：瞬間轉向並讓畫面黑幕眨一下（舒適度「淡出淡入轉身」）。

**設定（save.settings）**：`turnMode`（smooth／fade／instant）、`fxIntensity`（0.3–1，特效與閃光）、`hurtVignette`（0–1，受傷紅暈）。視窗失焦（blur）與分頁隱藏都會自動暫停。

**設計部 v2.0 欄位（程式端已支援）**
- `waves.stages[id].min_enemies_curve`（優先於 config）、`profile`（城鎮「本關節奏」顯示）。
- 事件 `signature:true`；`bell_tower`（守護據點）與 `void_eclipse`（怪物／經驗加倍）已實作，其他 kind 走 fallback。`fallback.drops_last`：該批怪的最後一隻掉寶箱。
- 寶箱品質 `drops.quality`／chest 事件 `quality`，升級次數看 `config.chest_qualities`；`boss` 品質＝魔王倒下當下自動開（保證進化＋3 次升級＋金幣＋裝備）。
- 魔王 `phase_overrides[]`（`min_enemies`、`summon{enemy,count,interval}`）、`enrage_after`（從登場起算，HUD 最後 60 秒倒數）。
- `config.early_game.pickup_radius_mul`／`enemy_damage_mul`（[[秒, 倍率]] 線性內插）、`no_downtime_rules.max_seconds_without_levelup`（超過就讓下一隻擊殺掉升級球，升級球會自己飛向玩家）。
- 卡片稀有度：`cards.rules.rarity = { rare, epic }`（預設 0.14／0.03；稀有直升 2 級、史詩直升 3 級），`recent_weight_mult`（最近出現沒選的卡降權重，預設 0.45）。

**呈現規則（第四輪）**
- 魔王／精英／半徑 ≥1.2m 的怪不會和鏡頭重疊（身體邊緣離玩家至少 0.6m）；跳砸落點離玩家至少「魔王半徑＋1.5m」。
- 貼近鏡頭的怪改走另一批平滑半透明繪製（由遠到近排序，留輪廓），不再用網點。
- 玩家站在還沒爆的預警圈（魔王招式、事件落點、自爆怪引信）內：畫面邊框閃爍＋指向最短逃出方向的箭頭。
- 魔王登場 2.2 秒內不跳選卡、不出其他提示；魔王倒下時正在選卡會直接收掉。
