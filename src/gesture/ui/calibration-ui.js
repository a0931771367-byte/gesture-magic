// 校準畫面：大約 12 秒，四個步驟，跑完自動存檔。
// 用法：const r = await runCalibration(gesture, parentEl, { video })  → 校準結果（或使用者按略過時 null）
import { createCalibration, CAL_STEPS } from "../calibration.js";
import { HAND_COLOR } from "./colors.js";

const CSS = `
.gcal{position:absolute;inset:0;background:rgba(6,10,20,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:16px;color:#fff;font:600 26px/1.4 system-ui,"Noto Sans TC",sans-serif;z-index:50;text-align:center}
.gcal h2{margin:0;font-size:30px}
.gcal canvas{border-radius:14px;background:#000;width:min(64vw,640px);aspect-ratio:4/3}
.gcal .steps{display:flex;gap:8px}.gcal .steps span{width:46px;height:8px;border-radius:4px;background:#ffffff33}
.gcal .steps span.done{background:#5dff9b}.gcal .steps span.on{background:#ffd36b}
.gcal .msg{font-size:26px;min-height:1.4em;color:#ffd36b}
.gcal .bar{width:min(64vw,640px);height:10px;border-radius:5px;background:#ffffff22;overflow:hidden}
.gcal .bar i{display:block;height:100%;width:0;background:#ffd36b}
.gcal button{font:inherit;font-size:22px;padding:8px 18px;border-radius:10px;border:0;cursor:pointer}
.gcal .tips{font-size:24px;color:#ffd36b}
`;

export function runCalibration(gesture, parent, { video = null } = {}) {
  if (!document.getElementById("gcal-style")) {
    const st = document.createElement("style"); st.id = "gcal-style"; st.textContent = CSS; document.head.appendChild(st);
  }
  const root = document.createElement("div");
  root.className = "gcal";
  root.innerHTML = `<h2>出發前，先讓魔法認得你的手</h2><div class="steps">${CAL_STEPS.map(() => "<span></span>").join("")}</div>
    <div class="txt"></div><canvas width="640" height="480"></canvas><div class="bar"><i></i></div><div class="msg"></div>
    <div><button class="skip">略過</button></div>`;
  parent.appendChild(root);
  const cv = root.querySelector("canvas"), g = cv.getContext("2d");
  const cal = createCalibration();
  const src = gesture.source;
  const oldSwap = src && "swap" in src ? src.swap : false;
  if (src && "swap" in src) src.swap = false;   // 校準要看「沒對調」的原始左右
  gesture.suspend(true);

  return new Promise(resolve => {
    const off = gesture.onFrame((frame, dt) => {
      cal.feed(frame, dt);
      draw(frame);
      if (cal.done) finish(cal.result);
    });
    root.querySelector(".skip").onclick = () => finish(null);

    function draw(frame) {
      const st = cal.step;
      root.querySelector(".txt").textContent = st.text;
      root.querySelectorAll(".steps span").forEach((s, i) => { s.className = i < cal.stepIndex ? "done" : i === cal.stepIndex ? "on" : ""; });
      root.querySelector(".bar i").style.width = `${Math.round(cal.progress * 100)}%`;
      root.querySelector(".msg").textContent = cal.msg;
      g.clearRect(0, 0, 640, 480);
      if (video && video.readyState >= 2) { g.save(); g.globalAlpha = 0.5; g.translate(640, 0); g.scale(-1, 1); g.drawImage(video, 0, 0, 640, 480); g.restore(); }
      // 畫圈軌跡（鏡像）
      const tr = cal.trail;
      if (tr.length > 1) {
        g.strokeStyle = "#ffd36b"; g.lineWidth = 3; g.beginPath();
        tr.forEach((p, i) => (i ? g.lineTo((1 - p.x) * 640, p.y * 480) : g.moveTo((1 - p.x) * 640, p.y * 480))); g.stroke();
      }
      for (const k of ["L", "R"]) {
        const lm = frame.hands[k]; if (!lm) continue;
        g.fillStyle = HAND_COLOR[k];
        for (const p of lm) { g.beginPath(); g.arc((1 - p.x) * 640, p.y * 480, 4, 0, 7); g.fill(); }
      }
    }
    function finish(result) {
      off();
      if (src && "swap" in src) src.swap = result ? result.swap : oldSwap;
      if (result) gesture.calibrate(result);
      gesture.suspend(false);
      if (result && result.tips.length) {
        root.innerHTML = `<h2>出發前，再調整一下就更準了！</h2><div class="tips">${result.tips.map(t => `<div>${t}</div>`).join("")}</div><div><button class="ok">知道了</button></div>`;
        root.querySelector(".ok").onclick = () => { root.remove(); resolve(result); };
      } else { root.remove(); resolve(result); }
    }
  });
}
