# src/gesture：手勢模組

負責：手勢互動部。這個模組把攝影機看到的手變成「指令事件」，不 import three，也不知道怪物在哪。
原型 `legacy/index.html` 裡的 MediaPipe 偵測、結印、彈指、拉弓、裂縫判定都搬到這裡，同時修了幾個原型的問題（見文末）。

## 怎麼接

```js
import { createGestureInput } from "./gesture/index.js";

const g = createGestureInput({ onCommand: cmd => bus.emit(cmd), classId: "mage", moveMode: "proto" });
await g.start(videoEl);      // 載 MediaPipe、開鏡頭；失敗會 throw，呼叫端改用鍵盤
// 每個遊戲 frame：
g.update(performance.now()); // 辨識自己節流在 30Hz；move 每次都送

g.setClass("mage" | "sword" | "rogue" | "archer");
g.setMoveMode("proto" | "joystick");
g.setMenu(true);             // 升級選卡畫面：改成比 1／2／3 選卡，不送 move／cast
g.setCruise(true);           // 定速前進（設定選項，減輕手痠）
g.keyboardActivity();        // 鍵盤層每次按鍵呼叫：2 秒內手勢不送移動、不自動暫停
g.setAutoPause(false);
g.state                      // HUD／教學讀的快照（左右手手勢、結印序列、蓄力、軌跡…）
g.stop();
```

## 指令事件

鍵盤層（`src/input/keyboard.js`）送一樣形狀的指令，`source` 改成 `"keyboard"`。

| type | 欄位 | 什麼時候送 |
| --- | --- | --- |
| `move` | `forward`、`strafe`、`turn`（-1..1）、`active` | 每次 `update()` 一筆。`forward > 0` 前進，`turn > 0` 往右轉。`active=false` 表示手勢沒在控制（看不到左手、選卡中、暫停、剛按過鍵盤），這時的 0 不是「✋ 停」，遊戲層應該聽鍵盤 |
| `aim` | `x`、`y`（畫面 0..1）、`visible` | 每個辨識幀。右手掌心位置，準心用 |
| `cast` | `skill`、`aim`（0..1 或 null）、`power?`、`path?`、`t`、`latencyMs`、`e2eMs`、`detectMs?` | 出招。`e2eMs` 是端到端估計（手勢判定＋辨識耗時＋鏡頭半幀＋畫面一幀）。`skill` 是 `fire` `lightning` `wind` `ice` `meteor` `rift` `booger` `arrow` |
| `ready` | | 法師進入預備 |
| `seal` | `token`、`seq`、`armed` | 法師結了一個印；`armed` 是已結成的招式 id 或 null |
| `charge` | `skill`、`power` | 蓄力：弓箭手拉弓 0..1、流氓上膛 1／放開 0。給 HUD 和音效 |
| `charged` | `skill`、`path?` | 準備好了：光之箭拉滿、空間斬裂縫劃好（帶裂縫路徑，可先畫出來） |
| `fail` | `skill`、`reason` | 出招失敗。`reason`：`bad_seal` `missed_seal`（比太快漏看一個印） `bad_shape` `incomplete` `timeout` `hand_lost` `too_short` |
| `cruise` | `on` | 定速前進開始／停止 |
| `gesture-rate` | `hz` | MediaPipe 太慢時自動降到 20／15Hz |
| `fatigue` | `side`、`seconds` | 同一隻手連續舉超過 90 秒，提醒可以開定速前進或改用鍵盤 |
| `choose` | `index`（1..3） | 選卡模式下比 1／2／3 根手指停 1 秒 |
| `choosing` | `index`、`progress` | 選卡進度，給 UI 畫圈 |
| `pause`／`resume` | | 雙手離開 2 秒暫停；手回來 0.4 秒繼續 |
| `dodge`／`interact` | | 左手 👍／👎，每次比出只送一次 |
| `hint` | `text`、`level`（`info` `ok` `fail`） | 給玩家看的提示文字。遊戲邏輯請用上面的結構化事件，不要解析中文 |

每個事件都帶 `t`（偵測時間，毫秒）。

遊戲層負責：用 `aim` 做 raycast 或找最近敵人、隕石能量檢查、冰牆放在 `aim`（三角形中心）、空間斬沿 `path` 判定。

## 手勢表

| 動作 | 手勢 |
| --- | --- |
| 移動（原型模式，預設） | 左手 ☝️ 前進、✌️ 後退、✊ 握拳左右移＝轉向、✋ 停。手勢停 0.3 秒才生效 |
| 移動（虛擬搖桿） | 左手 ✊ 握拳＝抓住搖桿，往上／下＝前進／後退，往左／右＝轉向；✋ 放開 |
| 閃避／互動 | 左手 👍／👎 |
| 法師 | 右手 ✌️ 預備 → 結印（✊ 火球、☝️ 落雷、👍 風刃、👌 畫三角形 冰牆、✊☝️👍 隕石）→ ✋ 施放。印結成後可以握著等時機（8 秒內；右手跟丟 0.7 秒印就散掉） |
| 魔劍士 | 👌 捏住劃線 → ✋ 手掌往前推（或張開停 0.7 秒）斬斷 |
| 流氓 | 拇指扣住食指或中指 → 快速彈出 |
| 弓箭手 | 👌 捏住拉弓（1.2 秒拉滿＝貫穿的光之箭）→ 放開 |
| 選卡 | 先張開手，再用任一手比 1／2／3 根手指停 1 秒（3 可以是食中無名、拇食中、或 👌 型；拇指＋食指是台灣的 8，不算） |
| 定速前進（選項） | ☝️ 一次＝自動前進，手可以放下或握拳轉向；✌️ 或 ✋＝停 |
| 暫停 | 雙手離開畫面 2 秒 |

## 檔案

| 檔案 | 內容 |
| --- | --- |
| `index.js` | 入口：`createGestureInput` |
| `classify.js` | 21 點 → 手勢（純函式） |
| `hand.js` | 單手狀態：去抖動、游標、往前推偵測、掉幀容忍 |
| `movement.js` | 左手兩種移動模式 |
| `classes/*.js` | 四職業出招判定 |
| `shapes.js` | 三角形、線段判斷 |
| `sources.js` | `CameraSource`（MediaPipe）、`ReplaySource`（重播）、`Recorder`（錄製） |
| `calibration.js` | 校準邏輯與存檔 |
| `ui/hand-preview.js` | 骨架預覽，顏色＝狀態，掌心圓環＝維持進度 |
| `ui/gesture-hint.js` | 左右手提示色塊 + 下一步文字（大字，1.5 公尺看得到） |
| `ui/calibration-ui.js` | 12 秒校準畫面 |
| `ui/colors.js` | 色票：左手青、右手金；灰＝閒置、黃＝維持中、綠＝準備好、紅＝失敗 |

## 測試與工具

- `node --test tests/gesture/*.test.mjs`：55 項自動測試，用合成手勢跑，不需要攝影機。涵蓋分類、四職業、移動、選卡、暫停、錄製回放、誤判、延遲，以及鏡頭雜訊壓力測試（手歪、遠近、抖動、幀間隔不穩、掉幀、左右手標籤翻轉）。
- `node tools/gesture-lab/replay-cli.mjs <錄影檔.json> [--reassign]`：重播錄影檔，列出指令和延遲；檔案有 `expect` 時比對，有 `marks` 時算命中率與誤放，不合格 exit 1（測試部回歸用）。`--reassign` 用錄到的 MediaPipe 原始偵測重跑左右手分配。
- `node tools/gesture-lab/make-fixtures.mjs`：重新產生 `tools/gesture-lab/fixtures/` 的示範錄影檔。
- `tools/gesture-lab/index.html`：手勢實驗室。開鏡頭看骨架、指令紀錄、延遲；可錄製下載錄影檔，或載入錄影檔重播。錄製時每次想出招就按空白鍵標記，錄完用 replay-cli 就能算真人的命中率和誤放率。

## 延遲

企劃書的完成標準是「辨識到出招小於 150 毫秒」。`cast.latencyMs` 的定義是：決定出招的手勢在原始資料中第一次出現，到送出 `cast` 的時間。測試在 30Hz 下量到：

| 職業 | 延遲 |
| --- | --- |
| 法師（印結成 → ✋） | 約 70–100 ms（✋ 只要 2 幀確認 + 0.05 秒） |
| 弓箭手（放開） | 約 35 ms |
| 流氓（彈出） | 約 35–70 ms |
| 魔劍士（往前推） | 0–35 ms（從推到門檻算起） |

端到端還要加上鏡頭一幀（約 33 ms）、MediaPipe 辨識和畫面一幀。實驗室頁面開鏡頭時會用實測的辨識毫秒數估計；重播時不估計。
還沒有真人錄影：請在手勢實驗室按「● 錄製」錄真人資料，放進 `tools/gesture-lab/fixtures/` 就會成為回歸測試。

出一招的總時間（從開始比手勢算，含去抖動和維持門檻）：法師單印招式約 0.5～0.8 秒、連發每招 ≤ 0.8 秒（每分鐘 75 招以上）、隕石約 0.9～1.5 秒（合成手勢實測，範圍是瞬間換手勢到真人速度換手勢）；流氓約 0.3 秒一發；弓箭手看蓄力；魔劍士約 0.8 秒一斬。
去抖動用時間算（一般手勢 60ms、捏合 30ms，至少 2 幀），所以降到 15Hz 時延遲仍 < 150ms（有測試）。

## 和原型相比修了什麼

- 握拳時拇指壓住食指尖，原型會誤判成 👌：現在要求食指伸出一段才算捏合。
- 左右手標籤翻轉：加了 `HandAssigner`，單手時跟記憶中兩隻手的位置比、最近的那邊優先，標籤要持續 150ms 都說另一邊才換；雙手交叉時用最近鄰。
- 掉幀：0.15 秒內手勢不變；拉弓蓄力、劃裂縫保留 0.5 秒，手回來接著做；結印 4 秒。
- 法師節奏：拿掉出招後 0.5 秒冷卻和失敗冷卻，預備與結印門檻縮短；結錯印只退回預備，不用重比 ✌️；比太快漏看一個印時會說是哪個印沒看到。（試過「放完直接接印」的連段，但放鬆時自然握拳會誤結火球的印，第 2 輪審查後拿掉。）
- 選卡：選單跳出時要先張開手才開始計時，正在比的 ☝️／✌️ 不會把卡選走。
- MediaPipe 太慢時自動降頻（20／15Hz），流氓彈指的判定時間窗跟著幀間隔放寬。
- 流氓：要「拇指不動、只有那根手指快速彈直」才算彈指；慢慢把拳頭打開、握拳換 ✌️、比讚換比 1 都不算。👌 手勢不算上膛。
- 已解印時施放手勢 ✋ 只要 2 幀確認，原型要 3 幀 + 0.12 秒。
- 新增「比 3」手勢（選卡用）；移除用不到的雙手握拳印，避免和左手握拳轉向衝突。
- 游標範圍可以校準，不再寫死；左右手對調由校準自動偵測。
