import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { pickLine, introLines, outroLines, townLines, defeatLine, endlessDefeatLine, bossToast, eventToast, ToastQueue } from '../../src/story/storyRuntime.js';
const story = JSON.parse(fs.readFileSync(new URL('../../public/data/story.json', import.meta.url)));
const waves = JSON.parse(fs.readFileSync(new URL('../../public/data/waves.json', import.meta.url)));
const enemies = JSON.parse(fs.readFileSync(new URL('../../public/data/enemies.json', import.meta.url)));

describe('story.json 完整性', () => {
  it('每個副本都有 intro≤3、outro=2、introShort', () => {
    for (const id of Object.keys(waves.stages)) {
      const st = story.stages[id]; expect(st, id).toBeTruthy();
      expect(st.intro.length).toBeLessThanOrEqual(3); expect(st.outro.length).toBe(2); expect(st.introShort).toBeTruthy();
      expect(story.town[id], id).toBeTruthy();
    }
  });
  it('每個章節事件 kind 都有提示句，每隻魔王都有出場句', () => {
    const kinds = new Set(Object.values(waves.stages).flatMap((s) => s.events.filter((e) => e.type === 'event').map((e) => e.kind)));
    for (const k of kinds) expect(eventToast(story, k), k).toBeTruthy();
    const bosses = new Set(Object.values(waves.stages).flatMap((s) => s.events.filter((e) => e.type === 'boss').map((e) => e.enemy)));
    for (const b of bosses) expect(bossToast(story, b, 'spawn'), b).toBeTruthy();
  });
  it('四個職業×兩種輸入，每行都有文字', () => {
    for (const st of Object.values(story.stages)) for (const c of ['mage', 'sword', 'rogue', 'archer']) for (const i of ['gesture', 'keyboard'])
      for (const l of [...st.intro, ...st.outro]) expect(pickLine(l, i, c)).not.toBe('');
  });
});

describe('執行規則', () => {
  it('序章依職業換教學句，教學句停 3.5 秒', () => {
    const m = introLines(story, 'p_1', { input: 'gesture', classId: 'mage' });
    expect(m[1]).toEqual({ text: '握拳 ✊，放出火球！', hold: 3.5 });
    expect(introLines(story, 'p_1', { input: 'keyboard', classId: 'sword' })[1].text).toContain('右鍵');
    expect(introLines(story, 'p_1', { input: 'gesture', classId: 'rogue' })[2].hold).toBe(2.4);
  });
  it('看過的副本只播一句', () => expect(introLines(story, 'c1_s1', { seen: true })).toHaveLength(1));
  it('主線魔王倒下不出 defeat toast，無盡模式才出', () => {
    expect(bossToast(story, 'boss_slime_king', 'defeat')).toBeNull();
    expect(bossToast(story, 'boss_slime_king', 'defeat', { endless: true })).toBeTruthy();
  });
  it('解鎖職業時 unlock 與主線句都要給', () => {
    const r = townLines(story, { lastCleared: 'c1_boss', newClass: 'rogue' });
    expect(r.lines).toHaveLength(2);
    expect(townLines(story, { lastCleared: 'c1_boss', seenTown: ['c1_boss'], rand: () => 0 }).lines[0]).toBe(story.town.repeat[0]);
  });
  it('死亡句：有變數用變數，否則依章節', () => {
    expect(defeatLine(story, { vars: { bossHp: 12 }, rand: () => 0 })).toContain('12%');
    expect(defeatLine(story, { chapter: 3, rand: () => 0 })).toContain('冰面');
    expect(endlessDefeatLine(story, { record: true, vars: { time: '6:02' } })).toContain('6:02');
    expect(endlessDefeatLine(story, { vars: {}, rand: () => 0 })).not.toMatch(/\{/);
  });
  it('toast 佇列：一次一則、間隔 2.5 秒、選卡時不出、過時丟掉、突襲中閒聊延後', () => {
    const q = new ToastQueue();
    q.push({ text: "甲", priority: 2 }); q.push({ text: '乙乙乙乙乙', priority: 4 });
    expect(q.update(0.1).text).toBe('乙乙乙乙乙');
    expect(q.update(0.1)).toBeNull();
    let shown = null; for (let i = 0; i < 40 && !shown; i++) shown = q.update(0.1);
    expect(shown).toBeNull();                       // 甲排隊超過 3 秒被丟掉
    q.push({ text: '商人', priority: 1 });
    expect(q.update(0.1, { blocked: true })).toBeNull();
    expect(q.update(0.1, { surge: true })).toBeNull();
    expect(q.update(0.1).text).toBe('商人');
    q.push({ text: '半血', tag: 'half', boss: 1, priority: 4 }); q.push({ text: '狂暴', tag: 'enrage', boss: 1, priority: 4 });
    expect(q.q.map((x) => x.text)).toEqual(['狂暴']);
  });
});
