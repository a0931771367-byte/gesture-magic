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
g.state                      // HUD／教學讀的快照（左右手手勢、結印序列、蓄力、軌跡…）
g.stop();
```

## 指令事件

鍵盤層（`src/input/keyboard.js`）送一樣形狀的指令，`source` 改成 `"keyboard"`。

| type | 欄位 | 什麼時候送 |
| --- | --- | --- |
| `move` | `forward`、`strafe`、`turn`（-1..1） | 每次 `update()` 一筆。`forward > 0` 前進，`turn > 0` 往右轉 |
| `aim` | `x`、`y`（畫面 0..1）、`visible` | 每個辨識幀。右手掌心位置，準心用 |
| `cast` | `skill`、`aim`（0..1 或 null）、`power?`、`path?`、`t`、`latencyMs` | 出招。`skill` 是 `fire` `lightning` `wind` `ice` `meteor` `rift` `booger` `arrow` |
| `charge` | `skill`、`power` | 弓箭手拉弓中，給 HUD 畫蓄力條；放開或取消時送 `power: 0` |
| `choose` | `index`（1..3） | 選卡模式下比 1／2／3 根手指停 1 秒 |
| `choosing` | `index`、`progress` | 選卡進度，給 UI 畫圈 |
| `pause`／`resume` | | 雙手離開 2 秒暫停；手回來 0.4 秒繼續 |
| `dodge`／`interact` | | 左手 👍／👎，每次比出只送一次 |
| `hint` | `text`、`level`（`info` `ok` `fail`） | 給玩家看的提示（例如「看不出是三角形」），也可以拿來配音效 |

遊戲層負責：用 `aim` 做 raycast 或找最近敵人、隕石能量檢查、冰牆放在 `aim`（三角形中心）、空間斬沿 `path` 判定。

## 手勢表

| 動作 | 手勢 |
| --- | --- |
| 移動（原型模式，預設） | 左手 ☝️ 前進、✌️ 後退、✊ 握拳左右移＝轉向、✋ 停。手勢停 0.3 秒才生效 |
| 移動（虛擬搖桿） | 左手 ✊ 握拳＝抓住搖桿，往上／下＝前進／後退，往左／右＝轉向；✋ 放開 |
| 閃避／互動 | 左手 👍／👎 |
| 法師 | 右手 ✌️ 預備 → 結印（✊ 火球、☝️ 落雷、👍 風刃、👌 畫三角形 冰牆、✊☝️👍 隕石）→ ✋ 施放 |
| 魔劍士 | 👌 捏住劃線 → ✋ 手掌往前推（或張開停 0.7 秒）斬斷 |
| 流氓 | 拇指扣住食指或中指 → 快速彈出 |
| 弓箭手 | 👌 捏住拉弓（1.2 秒拉滿＝貫穿金箭）→ 放開 |
| 選卡 | 任一手比 1／2／3 根手指停 1 秒 |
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

- `node --test tests/gesture/*.test.mjs`：28 項自動測試，用合成手勢跑，不需要攝影機。涵蓋分類、四職業、移動、選卡、暫停、錄製回放、誤判、延遲。
- `node tools/gesture-lab/replay-cli.mjs <錄影檔.json>`：重播錄影檔，列出指令和延遲；檔案有 `expect` 時比對，不符 exit 1（測試部回歸用）。
- `node tools/gesture-lab/make-fixtures.mjs`：重新產生 `tools/gesture-lab/fixtures/` 的示範錄影檔。
- `tools/gesture-lab/index.html`：手勢實驗室。開鏡頭看骨架、指令紀錄、延遲；可錄製下載錄影檔，或載入錄影檔重播。

## 延遲

企劃書的完成標準是「辨識到出招小於 150 毫秒」。`cast.latencyMs` 的定義是：決定出招的手勢在原始資料中第一次出現，到送出 `cast` 的時間。測試在 30Hz 下量到：

| 職業 | 延遲 |
| --- | --- |
| 法師（已解印 → ✋） | 約 70–100 ms（✋ 只要 2 幀確認 + 0.05 秒） |
| 弓箭手（放開） | 約 35 ms |
| 流氓（彈出） | 約 35–70 ms |
| 魔劍士（往前推） | 0–35 ms（從推到門檻算起） |

端到端還要加上鏡頭一幀（約 33 ms）和 MediaPipe 辨識（實驗室頁面會顯示實際毫秒數）。

## 和原型相比修了什麼

- 握拳時拇指壓住食指尖，原型會誤判成 👌：現在要求食指伸出一段才算捏合。
- 短暫掉幀（0.15 秒內）不再中斷結印、拉弓。
- 流氓：慢慢把拳頭打開不算彈指（放開後 120 ms 內要彈直），👌 手勢不算蓄力。
- 已解印時施放手勢 ✋ 只要 2 幀確認，原型要 3 幀 + 0.12 秒。
- 新增「比 3」手勢（選卡用）；移除用不到的雙手握拳印，避免和左手握拳轉向衝突。
- 游標範圍可以校準，不再寫死；左右手對調由校準自動偵測。
