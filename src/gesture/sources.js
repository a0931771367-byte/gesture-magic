// 手部資料來源。所有來源都實作 poll(now) → frame | null。
// frame = { t: 毫秒, hands: { L: 21點|null, R: 21點|null } }

const MP_VER = "0.10.14";
const MP_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}`;
const MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

// 把 MediaPipe 的結果換成 L／R。MediaPipe 的 handedness 在未鏡像畫面上就是使用者自己的左右手。
export function splitHands(landmarks, handedness, swap = false) {
  const hands = { L: null, R: null };
  (landmarks || []).forEach((lm, i) => {
    const raw = handedness?.[i]?.[0]?.categoryName || "Right";
    let side = raw === "Left" ? "L" : "R";
    if (swap) side = side === "R" ? "L" : "R";
    if (hands[side]) side = side === "R" ? "L" : "R"; // 兩隻都判成同一邊時，第二隻給另一邊
    if (!hands[side]) hands[side] = lm.map(p => ({ x: p.x, y: p.y, z: p.z }));
  });
  return hands;
}

/** 攝影機 + MediaPipe。start() 失敗會 throw，呼叫端改用鍵盤。 */
export class CameraSource {
  constructor(video, { swap = false, width = 640, height = 480 } = {}) {
    this.video = video; this.swap = swap; this.width = width; this.height = height;
    this.landmarker = null; this.lastVideoTime = -1; this.stream = null;
    this.delegate = null;
  }
  async start(onStatus = () => {}) {
    onStatus("載入手部追蹤模型中…");
    const { FilesetResolver, HandLandmarker } = await import(/* @vite-ignore */ `${MP_BASE}/vision_bundle.mjs`);
    const files = await FilesetResolver.forVisionTasks(`${MP_BASE}/wasm`);
    const opts = delegate => ({
      baseOptions: { modelAssetPath: MODEL, delegate },
      runningMode: "VIDEO", numHands: 2, minHandDetectionConfidence: 0.6, minTrackingConfidence: 0.5,
    });
    try { this.landmarker = await HandLandmarker.createFromOptions(files, opts("GPU")); this.delegate = "GPU"; }
    catch { this.landmarker = await HandLandmarker.createFromOptions(files, opts("CPU")); this.delegate = "CPU"; }
    onStatus("開啟攝影機…");
    this.stream = await navigator.mediaDevices.getUserMedia({ video: { width: this.width, height: this.height, facingMode: "user" } });
    this.video.srcObject = this.stream;
    this.video.muted = true; this.video.playsInline = true;
    await this.video.play();
    onStatus("把雙手舉到攝影機前面");
  }
  poll(now) {
    const v = this.video;
    if (!this.landmarker || v.readyState < 2 || v.currentTime === this.lastVideoTime) return null;
    this.lastVideoTime = v.currentTime;
    const t0 = performance.now();
    const res = this.landmarker.detectForVideo(v, now);
    const detectMs = performance.now() - t0;
    return { t: now, detectMs, hands: splitHands(res.landmarks, res.handedness || res.handednesses, this.swap) };
  }
  stop() {
    this.stream?.getTracks().forEach(t => t.stop());
    this.landmarker?.close?.();
    this.landmarker = null;
  }
}

/** 重播錄好的手勢檔。時間軸從第一次 poll 開始算，speed 可加速。 */
export class ReplaySource {
  constructor(recording, { loop = false, speed = 1 } = {}) {
    this.rec = recording; this.loop = loop; this.speed = speed;
    this.i = 0; this.t0 = null; this.done = false;
  }
  poll(now) {
    const F = this.rec.frames;
    if (!F.length) return null;
    if (this.t0 === null) this.t0 = now - F[0].t / this.speed;
    const rt = (now - this.t0) * this.speed;
    let out = null;
    while (this.i < F.length && F[this.i].t <= rt) out = F[this.i++];
    if (this.i >= F.length) {
      if (this.loop) { this.i = 0; this.t0 = now; } else this.done = true;
    }
    return out ? { t: now, src: out.t, hands: out.hands } : null;
  }
  stop() {}
}

/** 把畫面 frame 依序錄下來，存成 JSON。 */
export class Recorder {
  constructor() { this.frames = []; this.on = false; this.t0 = 0; }
  start(now = performance.now()) { this.frames = []; this.on = true; this.t0 = now; }
  push(frame) {
    if (!this.on) return;
    const r4 = v => Math.round(v * 1e4) / 1e4;
    const pack = lm => lm ? lm.map(p => ({ x: r4(p.x), y: r4(p.y), z: r4(p.z || 0) })) : null;
    this.frames.push({ t: Math.round(frame.t - this.t0), hands: { L: pack(frame.hands.L), R: pack(frame.hands.R) } });
  }
  stop(meta = {}) {
    this.on = false;
    return { version: 1, kind: "gesture-recording", created: new Date().toISOString(), ...meta, frames: this.frames };
  }
}
