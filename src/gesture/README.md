# src/gesture/（手勢互動部負責）

這個資料夾由手勢互動部維護（branch `gesture-module`）。程式架構部只約定介面：

```js
import { createGestureInput } from './gesture/index.js'
const g = createGestureInput({ onCommand: cmd => commandBus.emit(cmd), screen: () => ({ w: innerWidth, h: innerHeight }) })
await g.start(videoEl)   // 失敗會 throw，遊戲自動退回鍵盤
g.update(nowMs)          // 每個畫面 frame 呼叫一次
g.setClass('mage' | 'sword' | 'rogue' | 'archer'); g.setMoveMode('proto' | 'joystick'); g.stop()
g.state                  // HUD 讀：左右手手勢、結印序列、候選招式
```

`src/main.js` 用 `import.meta.glob('./gesture/index.js')` 動態載入：檔案不存在時遊戲照常用鍵盤，不會建置失敗。
指令格式見 `docs/ARCHITECTURE.md`「指令事件」。
