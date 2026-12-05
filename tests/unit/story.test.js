import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { pickLine, introLines, outroLines, endingLines, townLines, defeatLine, endlessDefeatLine, bossToast, eventToast, ToastQueue } from '../../src/story/storyRuntime.js';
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
  it('法師第一次：劇情 1 句＋教學 2 句（3.5 秒）', () => {
    const r = introLines(story, 'p_1', { input: 'gesture', classId: 'mage' });
    expect(r.lines).toHaveLength(3); expect(r.lines[1].hold).toBe(3.5); expect(r.lines[1].text).toContain('✌️'); expect(r.taughtKeys).toEqual(['mage:gesture:0', 'mage:gesture:1']);
  });
  it('新職業第一次上場，就算副本看過也教得到', () => {
    const r = introLines(story, 'c1_s1', { input: 'keyboard', classId: 'sword', seen: true });
    expect(r.lines.map((l) => l.text)).toEqual([story.stages.c1_s1.introShort, '按住左鍵拖曳，畫線斬！', '線拖越長，斬得越多！']);
  });
  it('看過開場、教完操作：只播一句', () => {
    const taught = story.tutorials.mage.map((_, i) => `mage:keyboard:${i}`);
    expect(introLines(story, 'c1_s1', { seen: true, taught }).lines).toHaveLength(1);
  });
  it('第一次打倒最終魔王才接結局字幕', () => {
    expect(endingLines(story, { stageId: 'f_boss', firstClear: true }).length).toBeGreaterThan(5);
    expect(endingLines(story, { stageId: 'f_boss', firstClear: false })).toEqual([]);
  });
});

describe('結算與城鎮', () => {
  it('主線魔王倒下不出 defeat，無盡模式才出', () => {
    expect(bossToast(story, 'boss_slime_king', 'defeat')).toBeNull();
    expect(bossToast(story, 'boss_slime_king', 'defeat', { endless: true })).toBeTruthy();
  });
  it('解鎖職業時 unlock 與主線句都給；看過改抽 repeat', () => {
    expect(townLines(story, { lastCleared: 'c1_boss', newClass: 'rogue' }).lines).toHaveLength(2);
    expect(townLines(story, { lastCleared: 'c1_boss', seenTown: ['c1_boss'], rand: () => 0 }).lines[0]).toBe(story.town.repeat[0]);
  });
  it('死亡句：打到魔王報血量；魔王前不連續同一句', () => {
    expect(defeatLine(story, { vars: { bossHp: 12 } })).toContain('12%');
    const a = defeatLine(story, { chapter: 3, rand: () => 0 }); expect(a).toContain('冰面');
    expect(defeatLine(story, { chapter: 3, last: a, rand: () => 0 })).not.toBe(a);
    expect(endlessDefeatLine(story, { record: true, vars: { time: '6:02' } })).toContain('6:02');
    expect(endlessDefeatLine(story, { rand: () => 0 })).not.toMatch(/\{/);
  });
});

describe('提示佇列', () => {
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
