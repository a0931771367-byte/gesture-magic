// 手勢顏色提示的統一色票。HUD、骨架預覽、教學都用這組，玩家看一次就記得。
export const HAND_COLOR = { L: "#7fe3ff", R: "#ffd36b" };   // 左手青、右手金（和原型一致）

export const STATE_COLOR = {
  idle: "rgba(255,255,255,.55)", // 沒在做任何事
  hold: "#ffd36b",               // 手勢維持中（進度條在跑）
  ready: "#5dff9b",              // 準備好了：下一步就會出招
  fire: "#ffffff",               // 剛出招
  fail: "#ff5d6c",               // 失敗、中斷
  lost: "rgba(255,255,255,.25)", // 看不到這隻手
};

// 每種手勢對應的左手動作文字
export const LEFT_ACTION = {
  proto: { point: "前進", two: "後退", fist: "轉向", open: "停", thumbup: "閃避", thumbdown: "互動" },
  joystick: { fist: "搖桿", open: "放開", thumbup: "閃避", thumbdown: "互動" },
};

export const SKILL_NAME = {
  fire: "火球", lightning: "落雷", wind: "風刃", ice: "冰牆", meteor: "隕石",
  rift: "空間斬", booger: "鼻屎炸彈", arrow: "光之箭", holy: "聖光環", lance: "聖光矛",
};
