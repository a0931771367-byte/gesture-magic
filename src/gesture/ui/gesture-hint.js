// 手勢提示列：左右手各一個色塊，寫「現在看到什麼手勢 → 會做什麼」，顏色就是狀態。
// 下方一行文字說下一步要比什麼。大字、高對比，離螢幕 1.5 公尺也看得到。
// 用法：const hint = mountGestureHint(parentEl); 每 frame hint.update(gesture.state)
import { HAND_COLOR, LEFT_ACTION, SKILL_NAME } from "./colors.js";
import { handStateColor } from "./hand-preview.js";
import { ICON, LABEL } from "../classify.js";
import { TOKEN_ICON } from "../classes/mage.js";

const CSS = `
.gh{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;
  font:600 24px/1.25 system-ui,"Noto Sans TC",sans-serif;color:#fff;pointer-events:none;text-shadow:0 2px 4px #000a;z-index:20}
.gh-row{display:flex;gap:12px}
.gh-chip{display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:14px;background:rgba(10,14,24,.72);
  border:3px solid var(--c);min-width:190px;transition:border-color .12s, transform .12s}
.gh-chip .ic{font-size:32px;line-height:1}
.gh-chip .tx{display:flex;flex-direction:column}
.gh-chip .sd{font-size:20px;color:var(--h)}
.gh-chip .bar{height:5px;border-radius:3px;background:var(--c);margin-top:4px;width:0;transition:width .05s linear}
.gh-chip.pulse{transform:scale(1.08)}
.gh-next{padding:6px 14px;border-radius:10px;background:rgba(10,14,24,.6);font-size:22px}
.gh-next.fail{color:#ff8a94}.gh-next.ok{color:#9dffbf}
`;

function nextStep(s) {
  const c = s.cls || {};
  if (s.paused) return "雙手舉回畫面就繼續";
  if (s.menu) return s.choose ? "停住…換手勢就取消" : "先張開手，再比 1～3 根手指停 1 秒選卡";
  // 只有真的有東西保留著（拉弓中、劃裂縫中、印已結成）才說「還在」
  if (s.lost?.R && s.cls && (s.cls.drawing || s.cls.armed)) return "右手跟丟了！快舉回來，招式還在";
  if (!s.R.present && !s.L.present) return "把雙手舉到攝影機前面";
  switch (s.classId) {
    case "mage":
      if (c.stage === "idle") return "右手 ✌️ 預備結印";
      if (c.armed) return c.next?.length ? `${SKILL_NAME[c.armed]}就緒！✋ 放出去，或再比 ${c.next.map(t => TOKEN_ICON[t]).join("／")} 變隕石` : `${SKILL_NAME[c.armed]}的印結成了！✋ 張開手掌放出去`;
      if (c.seq.length) return `${c.seq.map(t => TOKEN_ICON[t]).join("")} 結好了！再比 ${c.next.map(t => TOKEN_ICON[t]).join("／")}，隕石就來了`;
      return "比出招式的印：✊ 火球　☝️ 落雷　👍 風刃　👌 畫三角形＝冰牆";
    case "archer": return c.power >= 1 ? "光之箭拉滿了！放手射穿一切" : c.drawing ? "拉弓中…放開就射出光之箭" : "右手 👌 捏住拉弓";
    case "sword": return c.rift ? "裂縫劃好了！✋ 手掌往前推，空間斬！" : c.drawing ? "劃出空間裂縫…放開就定住" : "右手 👌 捏住，在空中劃一條裂縫";
    case "rogue": return c.loaded ? "鼻屎炸彈上膛！手指一彈，轟出去！" : "拇指扣住食指，準備彈鼻屎炸彈！";
  }
  return "";
}

function rightAction(s) {
  const c = s.cls || {};
  switch (s.classId) {
    case "mage": return c.armed ? `${SKILL_NAME[c.armed]}就緒` : c.stage === "ready" ? (c.seq.length ? "結印中" : "預備") : "法師";
    case "archer": return c.drawing ? `拉弓 ${Math.round(c.power * 100)}%` : "弓箭手";
    case "sword": return c.rift ? "空間斬就緒" : c.drawing ? "劃裂縫" : "魔劍士";
    case "rogue": return c.loaded ? "鼻屎上膛" : "流氓";
  }
  return "";
}
function rightProgress(s) {
  const c = s.cls || {};
  switch (s.classId) {
    case "mage": return c.stage === "idle" ? c.readyProgress : c.armed ? 1 : c.sealProgress;
    case "archer": return c.power || 0;
    case "rogue": return c.loadProgress || 0;
    case "sword": return c.rift ? 1 : 0;
  }
  return 0;
}

export function mountGestureHint(parent) {
  if (!document.getElementById("gh-style")) {
    const st = document.createElement("style"); st.id = "gh-style"; st.textContent = CSS; document.head.appendChild(st);
  }
  const root = document.createElement("div");
  root.className = "gh";
  root.innerHTML = `<div class="gh-row">
    <div class="gh-chip" data-side="L" style="--h:${HAND_COLOR.L}"><span class="ic">—</span><span class="tx"><span class="sd">左手</span><span class="ac">—</span><span class="bar"></span></span></div>
    <div class="gh-chip" data-side="R" style="--h:${HAND_COLOR.R}"><span class="ic">—</span><span class="tx"><span class="sd">右手</span><span class="ac">—</span><span class="bar"></span></span></div>
  </div><div class="gh-next"></div>`;
  parent.appendChild(root);
  const chip = side => root.querySelector(`[data-side="${side}"]`);
  const next = root.querySelector(".gh-next");
  let lastCast = 0;

  function update(s) {
    for (const side of ["L", "R"]) {
      const el = chip(side), h = s[side];
      el.style.setProperty("--c", handStateColor(s, side));
      el.querySelector(".ic").textContent = h.present ? ICON[h.gesture] || "…" : "🚫";
      let act;
      if (!h.present) act = s.lost?.[side] ? "跟丟了…" : side === "L" && s.cruising ? "自動前進" : "看不到";
      else if (s.menu) act = s.choose ? `選第 ${s.choose.index} 張` : "張開手";
      else if (side === "L") act = s.cruising && h.gesture !== "fist" ? "自動前進" : (LEFT_ACTION[s.moveMode][h.gesture] || LABEL[h.gesture]);
      else act = rightAction(s);
      el.querySelector(".ac").textContent = act;
      const p = side === "L" ? (s.menu ? s.choose?.progress || 0 : Math.min(1, h.since / 0.3)) : rightProgress(s);
      el.querySelector(".bar").style.width = `${Math.round((h.present ? p : 0) * 100)}%`;
    }
    const recentHint = s.hint && s.t - s.hint.t < 1200 && s.hint.level !== "info" ? s.hint : null;
    next.textContent = recentHint ? recentHint.text : nextStep(s);
    next.className = "gh-next" + (recentHint ? " " + recentHint.level : "");
    if (performance.now() - lastCast > 160) chip("R").classList.remove("pulse");
  }
  return {
    update,
    /** 出招時呼叫，右手色塊跳一下 */
    pulse() { chip("R").classList.add("pulse"); lastCast = performance.now(); },
    destroy() { root.remove(); },
    el: root,
  };
}
