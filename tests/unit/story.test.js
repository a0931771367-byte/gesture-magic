import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { partyLine, pickLine, introLines, outroLines, endingLines, townLines, defeatLine, endlessDefeatLine, bossToast, eventToast, ToastQueue, pendingTutorial, tutorialLines, triggerTutorials } from '../../src/story/storyRuntime.js';
import { Hud } from '../../src/ui/hud.js';
const story = JSON.parse(fs.readFileSync(new URL('../../public/data/story.json', import.meta.url)));
const waves = JSON.parse(fs.readFileSync(new URL('../../public/data/waves.json', import.meta.url)));
const classes = JSON.parse(fs.readFileSync(new URL('../../public/data/classes.json', import.meta.url)));
const CLS = ['mage', 'sword', 'rogue', 'archer'], INP = ['gesture', 'keyboard'];
const run = (q, sec, opts = {}) => { const out = []; for (let i = 0; i < Math.round(sec / 0.05); i++) { const s = q.update(0.05, opts); if (s) out.push({ text: s.text, t: q.t }); } return out; };

describe('story.json 完整性', () => {
  it('每個副本都有 intro≤3、outro=2、introShort、town', () => {
    for (const id of Object.keys(waves.stages)) {
      const st = story.stages[id]; expect(st, id).toBeTruthy();
      expect(st.intro.length).toBeLessThanOrEqual(3); expect(st.outro.length).toBe(2); expect(st.introShort).toBeTruthy(); expect(story.town[id], id).toBeTruthy();
    }
  });
  it('每個章節事件、每隻魔王都有提示句', () => {
    const evs = Object.values(waves.stages).flatMap((s) => s.events);
    for (const k of new Set(evs.filter((e) => e.type === 'event').map((e) => e.kind))) expect(eventToast(story, k), k).toBeTruthy();
    for (const b of new Set(evs.filter((e) => e.type === 'boss').map((e) => e.enemy))) expect(bossToast(story, b, 'spawn'), b).toBeTruthy();
  });
  it('每個職業都有教學，四職業×兩種輸入每行都有字', () => {
    for (const c of classes.classes.map((x) => x.id)) expect(story.tutorials[c]?.length, c).toBeGreaterThan(0);
    for (const c of CLS) for (const i of INP) {
      for (const st of Object.values(story.stages)) for (const l of [...st.intro, ...st.outro, st.introShort]) expect(pickLine(l, i, c)).not.toBe('');
      for (const l of story.tutorials[c]) expect(pickLine(l, i, c)).not.toBe('');
    }
  });
});

describe('開場與教學', () => {
  it('第一次：先教攻擊再教移動；劇情最多 2 句（最重要的在第 1 句）', () => {
    const tut = pendingTutorial(story, { classId: 'mage', input: 'gesture' });
    expect(tut.map((t) => t.key)).toEqual(['mage:gesture:0', 'all:gesture:move:proto']);
    const intro = introLines(story, 'p_1', { input: 'gesture', classId: 'mage', withTutorial: true });
    expect(intro).toHaveLength(2); expect(intro[0].text).toContain('手心');
    expect(tutorialLines(tut)[0]).toMatchObject({ hold: 3.5, key: 'mage:gesture:0' });
    expect(pendingTutorial(story, { classId: 'mage', input: 'keyboard' })[1].text).toContain('Shift');   // 法師第 2 步就是閃避
  });
  it('新職業第一次上場，就算副本看過也教得到', () => {
    expect(pendingTutorial(story, { classId: 'sword', input: 'keyboard' }).map((t) => t.text)).toEqual(['按住左鍵拖曳，畫線斬！', '按 Shift 閃避！']);
    expect(introLines(story, 'c1_s1', { seen: true, withTutorial: true })).toHaveLength(1);
  });
  it('看過開場、教完操作：只播一句；隕石改成能量夠時才教', () => {
    const taught = ['all:gesture:move:proto', ...story.tutorials.mage.map((_, i) => `mage:keyboard:${i}`)];
    expect(pendingTutorial(story, { classId: 'mage', input: 'keyboard', taught })).toEqual([]);
    expect(triggerTutorials(story, { classId: 'mage', input: 'keyboard' })[0]).toMatchObject({ when: 'energy_ready', key: 'mage:keyboard:meteor' });
  });
  it('第一次打倒最終魔王才接結局字幕；遊戲內 outro 只在第一次通關播第 1 句', () => {
    expect(endingLines(story, { stageId: 'f_boss', firstClear: true }).length).toBeGreaterThan(5);
    expect(endingLines(story, { stageId: 'f_boss', firstClear: false })).toEqual([]);
    expect(outroLines(story, 'c1_boss', { inGame: true, firstClear: true })).toHaveLength(1);
    expect(outroLines(story, 'c1_boss', { inGame: true, firstClear: false })).toHaveLength(0);
    expect(outroLines(story, 'c1_boss')).toHaveLength(2);
  });
});

describe('HUD 字幕（遊戲時間、播完才記教過）', () => {
  const fake = () => { const h = Object.create(Hud.prototype); h.el = { story: { innerHTML: '' } }; return h; };
  it('選卡期間字幕不走；被打斷的教學句可見時間 ≥ 3 秒；播完才回呼', () => {
    const h = fake(), done = [];
    h.onStoryDone = (k) => done.push(k);
    h.storyLines([{ text: '劇情', hold: 2.4 }], 2.4, 0);
    h.appendStory([{ text: '教學', hold: 3.5, key: 'k1' }]);
    let seen = 0; const tick = (sec, frozen) => { for (let i = 0; i < sec / 0.05; i++) { h.tickStory(frozen ? 0 : 0.05); if (!frozen && h.el.story.innerHTML.includes('教學')) seen += 0.05; } };
    tick(3.5); expect(done).toEqual([]);
    tick(10, true);                 // 選卡 10 秒
    h.extendStory();
    tick(8);
    expect(seen).toBeGreaterThanOrEqual(3); expect(done).toEqual(['k1']);
  });
  it('教學句沒播完就結束這局：不回呼', () => {
    const h = fake(), done = []; h.onStoryDone = (k) => done.push(k);
    h.storyLines([{ text: '教學', hold: 3.5, key: 'k1' }], 2.4, 0);
    for (let i = 0; i < 30; i++) h.tickStory(0.05);
    h.storyLines([{ text: '下一局' }], 2.4, 0);
    for (let i = 0; i < 100; i++) h.tickStory(0.05);
    expect(done).toEqual([]);
  });
});

describe('結算與城鎮', () => {
  it('主線魔王倒下不出 defeat，無盡模式才出', () => {
    expect(bossToast(story, 'boss_slime_king', 'defeat')).toBeNull();
    expect(bossToast(story, 'boss_slime_king', 'defeat', { endless: true })).toBeTruthy();
  });
  it('解鎖職業時 unlock 與主線句都給；看過改抽 repeat', () => {
    expect(townLines(story, { lastCleared: 'c1_boss', newClass: 'rogue' }).lines).toHaveLength(2);
    expect(townLines(story, { lastCleared: 'c1_boss', seenTown: ['c1_boss'], rand: () => 0 }).lines[0]).toBe(story.town.repeat.filter((l) => !l.party).map((l) => pickLine(l, 'keyboard', 'mage')).filter(Boolean)[0]);
  });
  it('夥伴加入句用名牌格式 {speaker, text}，名牌＝職業角色名', () => {
    for (const [id, c] of Object.entries(story.classes)) if (c.unlock) { expect(c.unlock.speaker, id).toBe(c.name); expect(typeof c.unlock.text).toBe('string'); }
    expect(townLines(story, { lastCleared: 'c1_boss', newClass: 'rogue' }).lines[0]).toEqual(story.classes.rogue.unlock);
  });
  it('v19：加入前的本人版只在加入前抽；守關者死亡用 guardianVars', () => {
    const pool = (joined) => new Set(Array.from({ length: 400 }, (_, i) => townLines(story, { lastCleared: 'c1_boss', seenTown: ['c1_boss'], classId: 'sword', joined, rand: () => (i + 0.5) / 400 }).lines[0]));
    const pre = pool([]), post = pool(['priest', 'rogue', 'archer', 'sword']);
    expect([...pre].some((l) => l.includes('先醒了'))).toBe(true); expect([...pre].some((l) => l.includes('冰每天'))).toBe(false);
    expect([...post].some((l) => l.includes('先醒了'))).toBe(false); expect([...post].some((l) => l.includes('冰每天'))).toBe(true);
    expect(defeatLine(story, { vars: { guardianHp: 20 } })).toContain('一口氣推過去');
    expect(defeatLine(story, { vars: { guardianHp: 90 } })).toContain('升級球');
    expect(JSON.stringify(story.party_lines).match(/撐到最後/g)).toHaveLength(1);
  });
  it('死亡句：打到魔王報血量；魔王前不連續同一句', () => {
    expect(defeatLine(story, { vars: { bossHp: 12 } })).toContain('再一次就倒了');
    expect(defeatLine(story, { vars: { bossHp: 90 } })).toContain('多升幾級');
    const a = defeatLine(story, { chapter: 3, rand: () => 0 }); expect(a).toContain('冰面');
    expect(defeatLine(story, { chapter: 3, last: a, rand: () => 0 })).not.toBe(a);
    expect(endlessDefeatLine(story, { record: true, vars: { time: '6:02' } })).toContain('6:02');
    expect(endlessDefeatLine(story, { rand: () => 0 })).not.toMatch(/\{/);
  });
});

describe('提示佇列', () => {
  it('魔王出場前 1 秒開的寶箱：魔王台詞仍在大字後準時出（≤0.5 秒），寶箱之後補', () => {
    const q = new ToastQueue();
    q.push({ text: '🟨 金寶箱｜升級很多東西', sec: 4, priority: 2, keep: true }); run(q, 1);
    q.drop('preboss'); q.suspend(); q.push({ ...bossToast(story, 'boss_void_lord', 'spawn'), delay: 2.2 });
    const out = []; for (let i = 0; i < 160; i++) { const x = q.update(0.05, { blocked: i < 44 }); if (x) out.push({ text: x.text, t: i * 0.05 }); }
    expect(out[0].text).toContain('艾德'); expect(out[0].t).toBeLessThanOrEqual(2.2 + 0.5);
    expect(out.some((x) => x.text.includes('金寶箱'))).toBe(true);
  });
  it('已看 1.5 秒的一般提示被打斷不補播；同一句 40 秒內只出一次', () => {
    const q = new ToastQueue(); q.push({ text: '升級球出現了', priority: 2 }); run(q, 1.8); q.suspend();
    expect(run(q, 5)).toHaveLength(0);
    q.push({ text: '召喚', dedupe: 'summon' }); q.push({ text: '召喚', dedupe: 'summon' });
    expect(q.q).toHaveLength(1);
  });
  it('開場字幕播放中只出存活警告', () => {
    const q = new ToastQueue(); q.push({ text: '寶箱', priority: 2 }); q.push({ text: '❗ 流沙', priority: 3 });
    expect(run(q, 1, { onlyDanger: true }).map((x) => x.text)).toEqual(['❗ 流沙']);
  });
  it('合併的提示帶上兩則的 tag：drop 任一個都拿掉，noResume 也帶過去', () => {
    const q = new ToastQueue(); q.push({ text: '寶箱', priority: 2 }); q.push({ text: '魔王就要來了', priority: 2, tag: 'preboss', noResume: true });
    const out = run(q, 0.2); expect(out[0].text).toContain('魔王就要來了'); expect(q.showing.noResume).toBe(true);
    q.drop('preboss'); expect(q.showing).toBe(null); q.suspend();
    expect(run(q, 10)).toHaveLength(0);
  });
  it('town 句支援 byClass：選雷恩時不講「雷恩快撐不住了」', () => {
    const a = townLines(story, { lastCleared: 'c3_s3', seenTown: [], classId: 'sword' }).lines[0];
    const b = townLines(story, { lastCleared: 'c3_s3', seenTown: [], classId: 'mage' }).lines[0];
    expect(a).not.toContain('雷恩快撐不住'); expect(b).toContain('雷恩');
  });
  it('每個職業的大招都有能量滿教學，城鎮開場依職業', () => {
    for (const [c, id] of [['mage', 'meteor'], ['sword', 'dimension_sever'], ['rogue', 'booger_barrage'], ['archer', 'sun_arrow'], ['priest', 'angel_descent']]) for (const input of ['gesture', 'keyboard']) {
      const t = triggerTutorials(story, { classId: c, input });
      expect(t[0]).toMatchObject({ when: 'energy_ready', key: `${c}:${input}:${id}` }); expect(t[0].text).toBeTruthy();
    }
    expect(townLines(story, { classId: 'sword' }).lines[0]).toContain('雷恩');
  });
  it('大招教學用 speaker 小標，內文不重複名字；夥伴本人通關有 self_clear', () => {
    const t = triggerTutorials(story, { classId: 'sword', input: 'keyboard' })[0];
    expect(t.speaker).toBe('雷恩'); expect(t.text).not.toContain('雷恩');
    for (const c of ['priest', 'rogue', 'archer', 'sword']) expect(story.classes[c].self_clear).toBeTruthy();
  });
  it('夥伴喊話只來自已加入且不是自己的夥伴；夥伴有專屬閒聊與死亡句', () => {
    expect(partyLine(story, 'boss_void_lord', { classId: 'sword', joined: ['sword'] })).toBe(null);
    expect(partyLine(story, 'boss_void_lord', { classId: 'mage', joined: ['sword'] })).toMatchObject({ speaker: '雷恩' });
    expect(partyLine(story, 'boss_slime_king', { classId: 'mage', joined: ['priest'] })).toBe(null);
    const pool = (cid, joined) => { const p = new Set(); for (let i = 0; i < 60; i++) p.add(townLines(story, { lastCleared: 'c1_s1', seenTown: ['c1_s1'], classId: cid, joined, rand: () => i / 60 }).lines[0]); return [...p]; };
    expect(pool('mage', ['priest']).some((l) => l.includes('諾雅'))).toBe(true);    // 主角聽得到夥伴閒聊
    expect(pool('priest', ['priest']).some((l) => /^諾雅(說|每天)/.test(l))).toBe(false); // 不對諾雅本人講諾雅
    expect(pool('mage', []).some((l) => l.includes('諾雅'))).toBe(false);            // 還沒加入就不提
    expect(defeatLine(story, { classId: 'rogue', vars: { bossHp: 12 } })).toMatch(/再一次就倒了[\s\S]*艾德/);
    const ds = new Set(); for (let i = 0; i < 40; i++) ds.add(defeatLine(story, { classId: 'archer', rand: () => i / 40 }));
    expect([...ds].some((l) => l.includes('莎菈'))).toBe(true);
  });
  it('結局依職業換成第一人稱', () => {
    const e = endingLines(story, { stageId: story.ending_stage, firstClear: true, classId: 'sword' });
    expect(e.every((l) => typeof l === 'string')).toBe(true); expect(e.join('')).toContain('你回王都前');
    expect(endingLines(story, { stageId: story.ending_stage, firstClear: true, classId: 'mage' }).join('')).toContain('雷恩回王都前');
  });
  it('事件、魔王台詞、城鎮閒聊都依職業換句', () => {
    expect(eventToast(story, 'bell_tower', { classId: 'priest' }).text).not.toContain('諾雅');
    expect(eventToast(story, 'bell_tower', { classId: 'mage' }).text).toContain('諾雅');
    expect(bossToast(story, 'boss_fallen_knight', 'enrage', { classId: 'sword' }).speaker).not.toBe('雷恩');
    for (let i = 0; i < 20; i++) expect(townLines(story, { lastCleared: 'c1_s1', seenTown: ['c1_s1'], classId: 'sword', rand: () => i / 20 }).lines[0]).not.toMatch(/媽/);
  });
  it('教學提示被打斷會補播，完整播完才回報', () => {
    const q = new ToastQueue(); const done = []; q.onDone = (it) => it.key && done.push(it.key);
    q.push({ text: '能量夠了！按空白鍵放隕石！', sec: 4.5, priority: 2.5, keep: true, key: 'mage:keyboard:meteor' });
    run(q, 2); q.suspend(); expect(done).toEqual([]);
    expect(run(q, 6).some((x) => x.text.includes('隕石'))).toBe(true); expect(done).toEqual(['mage:keyboard:meteor']);
  });
  it('魔王出場後不再出「魔王就要來了」', () => {
    const q = new ToastQueue(); q.push({ text: '🎁 前方出現寶箱——魔王就要來了', sec: 3, tag: 'preboss', noResume: true });
    run(q, 1); q.drop('preboss'); q.suspend();
    expect(run(q, 10).some((x) => x.text.includes('魔王就要來了'))).toBe(false);
  });
  it('4 秒寶箱提示後緊接存活警告：立刻插隊，寶箱之後補完', () => {
    const q = new ToastQueue();
    q.push({ text: '金寶箱｜升級很多東西', sec: 4, priority: 2, keep: true });
    run(q, 0.5);
    q.push({ text: '❗ 避開紅圈！', priority: 3 });
    const out = run(q, 8);
    expect(out[0].text).toBe('❗ 避開紅圈！'); expect(out[0].t).toBeLessThan(0.6);
    expect(out[1].text).toContain('金寶箱');
  });
  it('選卡 10 秒（時間停住）後，一般提示還在', () => {
    const q = new ToastQueue(); q.push({ text: '敲響鐘樓！', priority: 2 });
    for (let i = 0; i < 200; i++) q.update(0, { blocked: true });
    expect(run(q, 1)[0].text).toBe('敲響鐘樓！');
  });
  it('突襲中閒聊延後、事件期間內不會丟', () => {
    const q = new ToastQueue(); q.push({ ...eventToast(story, 'altar', { duration: 40 }) });
    expect(run(q, 12, { surge: true })).toHaveLength(0);
    expect(run(q, 1)).toHaveLength(1);
  });
  it('同時進來的兩則一般提示合併成一則；魔王台詞等 delay', () => {
    const q = new ToastQueue(); q.push({ text: '精英A', priority: 2 }); q.push({ text: '寶箱B', priority: 2 });
    expect(run(q, 0.2)[0].text).toBe('精英A　寶箱B');
    const q2 = new ToastQueue(); q2.push({ ...bossToast(story, 'boss_slime_king', 'spawn'), delay: 2.7 });
    expect(run(q2, 2.5)).toHaveLength(0); expect(run(q2, 0.5)).toHaveLength(1);
  });
  it('半血與狂暴相隔太近只留狂暴', () => {
    const q = new ToastQueue(); q.push({ text: '半血', tag: 'half', boss: 1, priority: 2.5 }); q.push({ text: '狂暴', tag: 'enrage', boss: 1, priority: 2.5 });
    expect(q.q.map((x) => x.text)).toEqual(['狂暴']);
  });
});

describe('第 17 輪：守關者死亡、兩半句分行', () => {
  it('死在守關者手上報守關者血量，不說魔王', () => {
    const t = defeatLine(story, { vars: { guardianHp: 30 }, rand: () => 0 });
    expect(t).toContain('守關者'); expect(t).toContain('30'); expect(t).not.toContain('魔王');
  });
  it('魔王血量句和職業安慰句分兩行', () => {
    const t = defeatLine(story, { classId: 'rogue', vars: { bossHp: 12 } });
    const [a, b] = t.split('\n'); expect(a).toContain('再一次就倒了'); expect(b).toContain('艾德');
  });
});

describe('第 17 輪：城鎮閒聊進度', () => {
  const lines = (opts) => { const set = new Set(); for (let i = 0; i < 60; i++) for (const l of townLines(story, { lastCleared: 'f_1', seenTown: ['f_1'], rand: () => i / 60, ...opts }).lines) set.add(l); return [...set]; };
  it('雷恩還沒加入時，用雷恩玩不會聽到本人版「冰在退」', () => {
    expect(lines({ classId: 'sword', joined: [] }).some((l) => /冰每天都在退/.test(l))).toBe(false);
    expect(lines({ classId: 'sword', joined: ['sword'] }).some((l) => /冰每天都在退/.test(l))).toBe(true);
  });
  it('夥伴剛加入後第一次回城講這位夥伴', () => {
    const l = lines({ classId: 'mage', joined: ['rogue'], greet: 'rogue' });
    expect(l.length).toBeGreaterThan(0); expect(l.every((x) => /阿飛/.test(x))).toBe(true);
  });
});
