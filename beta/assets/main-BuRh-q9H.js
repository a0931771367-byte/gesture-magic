const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gesture-PGCQm-C9.js","./rolldown-runtime-P3Pd_6ND.js","./mage-DvncztKR.js","./movement-fgB438PY.js","./preload-helper-DRvfxHwN.js","./hand-preview-_IEaMXBs.js","./gesture-hint-BEF2XFuj.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DRvfxHwN.js";var t=null,n=null,r=.8;function i(){if(t)return t;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{t=new e,n=t.createGain(),n.gain.value=Math.max(0,Math.min(1,r))*.1,n.connect(t.destination)}catch{t=null}return t}function a(){let e=i();e?.state===`suspended`&&e.resume().catch(()=>{})}function o(e,i,a,o=`sine`,s=1){if(!t||t.state!==`running`||r<=0)return;let c=t,l=c.currentTime,u=c.createOscillator(),d=c.createGain();return u.type=o,u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(i,l+a),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(s,l+.015),d.gain.exponentialRampToValueAtTime(1e-4,l+a),u.connect(d),d.connect(n),u.start(l),u.stop(l+a+.02),{o:u,g:d,end:l+a}}var s=null;function c(e){if(!e||!t||t.currentTime>=e.end)return;let n=t.currentTime;try{e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(e.g.gain.value,n),e.g.gain.exponentialRampToValueAtTime(1e-4,n+.012),e.o.stop(n+.015)}catch{}}var l={ready:()=>o(880,1320,.12,`sine`,.7),pushStart:()=>{s=o(440,660,.1,`triangle`,.5)},fire:()=>{c(s),s=null,o(520,1560,.22,`sawtooth`,.45)},cancel:()=>o(220,140,.16,`square`,.35),setVolume:e=>{r=e,n&&(n.gain.value=Math.max(0,Math.min(1,e))*.1)}},u=[`config`,`classes`,`cards`,`enemies`,`waves`,`progression`,`talents`,`equipment`,`story`],d=new Set([`story`,`equipment`,`talents`]),f={crit:`crit_chance`,revives:`revive`,choices_per_level:`extra_choices`,energy_cost:`energy`,projectiles:`count`,tick:`hit_interval`,orbit_radius:`radius`,rot_speed:`speed`,strikes:`count`},p=new Set(`max_hp move_speed armor regen crit_chance crit_damage pickup_radius xp_gain gold_gain revive extra_choices reroll low_hp_damage heal_on_kill boss_damage cheat_death gem_burst
damage cooldown radius range speed width length pierce count duration energy delay meteor_count turn_speed invuln
split_count split_damage burn_dps burn_time fire_trail chain chain_falloff always_crit auto_cast_interval wind_reflect_ice freeze frozen_damage_taken shatter_damage seal_hold_time free_cast_chance
max_length linger_time linger_dps linger_slow echo_count echo_damage wave_damage wave_count lifesteal_per_hit parry_window counter_damage pull collapse_damage overheal_to_damage mirror_slash draw_time_max
mine_time mine_max poison_dps poison_stacks poison_spread bounce big_every big_mult always_mine mine_chain poison_pool pool_radius pool_time homing
charge_time damage_full full_charge_hold scatter_count scatter_damage scatter_on_partial scatter_recursive full_charge_crit mark_amp mark_spread rain_dps rain_radius rain_time all_full_charge fan_deg return pierce_full
hit_interval slow slow_time charges burst_damage burst_radius knockback size kill_heal heal_power heal_base heal_per_hit heal_cap smite_damage smite_count zone_dps zone_heal_ps zone_time overheal_shield_cap shield_burst smite_aoe_radius smite_kill_heal zone_follow zone_radius_mul zone_slow echo`.split(/\s+/));new Set(`max_hp move_speed armor regen crit_chance crit_damage pickup_radius xp_gain gold_gain revive extra_choices low_hp_damage heal_on_kill boss_damage
damage cooldown radius range speed width length pierce count duration energy delay meteor_count split_count split_damage burn_dps burn_time chain chain_falloff always_crit auto_cast_interval freeze frozen_damage_taken free_cast_chance
max_length charge_time damage_full pierce_full scatter_count hit_interval slow slow_time burst_damage burst_radius knockback size kill_heal heal_power heal_base heal_per_hit heal_cap smite_damage smite_count zone_dps zone_heal_ps zone_time overheal_shield_cap shield_burst smite_aoe_radius smite_kill_heal zone_follow zone_radius_mul zone_slow echo seal_hold_time`.split(/\s+/));var m={auto_orbs:`orbit`,auto_aura:`aura`,auto_sprite:`homing`,auto_thunder_cloud:`storm`,auto_frost_nova:`nova`,auto_missile:`homing`,auto_boomerang:`boomerang`,auto_guard:`guard`},h={swarm:`blob`,runner:`bat`,tank:`golem`,ranged:`goblin`,charger:`boar`,exploder:`imp`,splitter:`blob`},g={village:[`#6fd36b`,`#8a6cc8`,`#a07850`,`#9be04a`,`#b0684a`,`#ff7a3a`,`#4fb84a`],forest:[`#c87a5a`,`#cfe8ff`,`#6a8a3a`,`#7aa04a`,`#8a8a9a`,`#c0a0ff`,`#4a8a5a`],desert:[`#e8a050`,`#a07a5a`,`#b8a080`,`#d08040`,`#c89060`,`#5a4a8a`,`#e8d8a0`],frost:[`#a0c8ff`,`#4a5a8a`,`#8aa0c8`,`#6aa0ff`,`#c8d8ff`,`#5ad0ff`,`#f0f8ff`],void:[`#8a4aff`,`#ff4ab0`,`#5a2a8a`,`#b04aff`,`#3a2a6a`,`#ff6aff`,`#6a4a9a`]},_=[`swarm`,`runner`,`tank`,`ranged`,`charger`,`exploder`,`splitter`],v=new Set;function y(e,t){v.has(t)||(v.add(t),e.push(t))}function b(e){let t=new Map;if(!e)return t;if(Array.isArray(e))for(let n of e)t.set(n.id,n);else for(let[n,r]of Object.entries(e))n!==`schemaVersion`&&r&&typeof r==`object`&&t.set(n,{id:n,...r});return t}function x(e,t,n){let r=f[e.stat]||e.stat;return p.has(r)||y(t,`不認得的 stat「${e.stat}」（${n}），已忽略`),{...e,stat:r}}function S(e={}){let t={};for(let[n,r]of Object.entries(e))t[f[n]||n]=r;return t}var C=e=>{let t=String(e||``).toLowerCase();return t===`space`?`space`:t.startsWith(`lmb(hold`)?`hold`:t.startsWith(`lmb`)?`click`:t===`rmb`?`drag`:t};function w(e){let t=[];for(let[n,r]of Object.entries(e))r&&r.schemaVersion!=null&&r.schemaVersion>1&&t.push(`${n}.json schemaVersion ${r.schemaVersion} 比程式支援的 1 新`);let n=e.config||{},r={...n,player:{invuln:n.player_iframes??.5,crit_damage:n.crit_damage_base??1.5,turn_speed:2.4,...n.player||{}},slots:n.slots||{active:n.max_active_slots??6,passive:n.max_passive_slots??6},cards_per_choice:n.cards_per_choice??n.choices_per_level??3};delete r.schemaVersion;let i=b(e.classes?.classes??e.classes);for(let e of i.values())e.base=S(e.base||e.stats||{}),e.unlocked=e.unlocked??(e.unlock===`start`||e.unlock==null),e.icon=e.icon||{mage:`🥷`,sword:`⚔️`,rogue:`😈`,archer:`🏹`,priest:`🙏`}[e.id]||`✦`,e.skills=(e.skills||[]).map(e=>(e=typeof e==`string`?{id:e}:{...e},e.stats=S(e.stats),e.key=C(e.key),e.icon=e.icon||{fire:`🔥`,lightning:`⚡`,wind:`🌪️`,ice:`🧊`,meteor:`☄️`,rift:`🌀`,booger:`🟢`,arrow:`🏹`,holy:`✨`,lance:`🔱`,dimension_sever:`🌌`,booger_barrage:`🤧`,sun_arrow:`🌞`,angel_descent:`👼`}[e.id]||`✦`,e.color=e.color||{fire:`#ff8a3a`,lightning:`#cfe3ff`,wind:`#b8ffd8`,ice:`#9fe6ff`,meteor:`#ffcf6b`,rift:`#d8b4ff`,booger:`#9be15d`,arrow:`#ffe27a`}[e.id],e));let a=new Map,o=e.cards?.rules||{};for(let n of e.cards?.cards??[]){let e={...n};e.type=e.type||{skill:`skill_mod`,auto:`auto`,stat:`stat`}[e.kind]||e.kind;let i=(e.levels||[]).map(n=>(n||[]).map(n=>x(n,t,`cards.${e.id}`)));e.levelsRaw=i,e.levels=e.cumulative===!1||e.levelsAreTotals?i:i.map((e,t)=>i.slice(0,t+1).flat()),e.maxLevel=e.maxLevel??e.max_level??(e.levels.length||r.card_max_level||5),e.icon=e.icon||T(e),e.weight=e.weight??1,e.type===`auto`&&(e.weapon=e.weapon||{behavior:e.behavior||m[e.id]||`homing`,stats:S(e.stats)}),e.type===`auto`&&e.weapon&&(e.weapon.stats=S(e.weapon.stats)),a.set(e.id,e)}let s=e.cards?.evolutions;for(let e of Array.isArray(s)?s:Object.entries(s||{}).map(([e,t])=>({id:e,...t}))){let n=(e.requires||[]).map(e=>typeof e==`string`?{id:e.split(`@`)[0],level:Number(e.split(`@`)[1]||1)}:e);a.set(e.id,{type:`evolution`,maxLevel:1,icon:e.icon||`🌟`,...e,requires:n,levels:[(e.mods||e.levels?.[0]||[]).map(n=>x(n,t,`evolutions.${e.id}`))]})}let c=b(e.enemies?.enemies??e.enemies),l=e.enemies?.theme_map||{};for(let e of c.values()){let t=e.radius??1;e.size=e.size??t*1.3,e.r=e.collision_radius??(e.boss?t*.55:t*.6),e.damage=e.damage??e.contact_damage??5,e.behavior={keep_distance:`ranged`,charge:`charger`}[e.behavior]||e.behavior||(e.boss?`boss`:`chase`),e.boss&&(e.behavior=`boss`);let n=e.attack||{};e.behavior===`ranged`&&Object.assign(e,{range:e.range??n.range??14,shot_cooldown:e.shot_cooldown??n.cooldown??2.5,shot_speed:e.shot_speed??n.speed??10,shot_damage:n.damage??e.damage,telegraph:n.telegraph??.5}),e.behavior===`charger`&&Object.assign(e,{charge_speed:e.charge_speed??n.dash_speed??13,charge_range:e.charge_range??n.trigger_range??11,windup:n.windup??.7,charge_cooldown:n.cooldown??3,dash_damage:n.damage??e.damage}),e.behavior===`suicide`&&Object.assign(e,{fuse:n.fuse??.7,blast_damage:n.damage??15,blast_radius:n.radius??2.5}),typeof e.sprite==`string`&&(e.sprite={src:`assets/${e.sprite}`,frames:4});let r=e.archetype||(e.elite?e.behavior===`charger`?`charger`:`tank`:null),i=[[/treant|樹人|古樹/,`treant`,`#6a8a3a`],[/bat|蝙/,`bat`,`#8a5ad0`],[/野豬|boar/,`boar`,`#a0603a`],[/石像|golem/,`golem`,`#b0a080`],[/騎士|knight/,`golem`,`#9ab8d8`],[/巨漢|brute/,`golem`,`#6a3a9a`],[/void|虛無/,`imp`,`#7a3ab0`],[/slime|史萊姆/,`king`,`#4fc0ff`]];if(!e.shape&&(e.boss||e.guardian)){let t=`${e.id} ${e.name||``}`,n=i.find(([e])=>e.test(t));n&&(e.shape=n[1],e.color=e.color||n[2]),e.crown=!0}if(e.shape||e.boss||e.guardian||(/樹人|treant/.test(`${e.id}${e.name}`)?e.shape=`treant`:/菇|mushroom/.test(`${e.id}${e.name}`)?e.shape=`mushroom`:/寶藏|treasure/.test(`${e.id}${e.name}`)&&(e.shape=`treasure`,e.color=e.color||`#ffcf3a`)),e.guardian&&/樹人/.test(e.name||``)&&(e.color=`#9acb5a`),e.shape=e.shape||(e.boss?`king`:h[r]||`blob`),!e.color){let t=g[e.theme]||g.village;e.color=e.boss?`#4fc0ff`:t[Math.max(0,_.indexOf(r))]||t[0]}e.name=e.name?.replace(/（精英）$/,``)}let u=b(e.waves?.stages??Object.fromEntries(Object.entries(e.waves||{}).filter(([e])=>e!==`schemaVersion`&&e!==`endless`))),d=[...u.keys()];d.forEach((e,t)=>{let n=u.get(e);n.next=n.next??d[t+1]??null,n.duration=n.duration??r.run_duration??240}),u.has(`sandbox`)||u.set(`sandbox`,{id:`sandbox`,name:`空白關卡（測試）`,dev:!0,theme:`village`,duration:240,events:[{t:[0,240],enemy:c.has(`slime`)?`slime`:[...c.keys()][0],rate:2,pattern:`front_arc`}]});let f=e.progression||{},p={...f,xp_curve:f.xp_curve||f.run_level?.xp_to_next||{base:5,add:3,growth:1.12},account_xp_curve:f.account_xp_curve||f.account_level?.xp_to_next||{base:100,add:40,growth:1.08},talent_points_per_level:f.talent_points_per_level??f.account_level?.talent_points_per_level??1,gem_values:f.run_level?.gem_values||{small:1,medium:5,large:25}},v=new Map,y=e.talents?.branches||[];for(let e of y)for(let n of e.nodes||[])v.set(n.id,{...n,branch:e.id,maxLevel:n.max??n.maxLevel??10,perLevel:(n.per_level||n.perLevel||[]).map(e=>x(e,t,`talents.${n.id}`)),desc:n.desc||k(n.per_level||n.perLevel||[],`／級`)});for(let n of e.talents?.talents||[])v.set(n.id,{...n,perLevel:(n.perLevel||[]).map(e=>x(e,t,`talents.${n.id}`))});let w=e.talents?.rules||{},E=e.equipment||{},D={slots:[`weapon`,`armor`,`trinket1`,`trinket2`],...E},O=[`一`,`二`,`三`,`四`];D.slotList=[];for(let e of E.slots||D.slots){let t=typeof e==`string`?{id:e,name:e}:e,n=t.count??1;for(let e=0;e<n;e++)D.slotList.push({id:n>1?`${t.id}${e+1}`:t.id,base:t.id,name:n>1?`${t.name}${O[e]}`:t.name})}D.slots=D.slotList.map(e=>e.id),D.rarities=(E.rarities||[]).map(e=>({...e,weight:e.weight??e.drop_weight??1})),D.items=b(E.items??E.bases??[]);for(let e of D.items.values())e.mods=(e.mods||(e.main?[e.main]:[])).map(n=>x(n,t,`equipment.${e.id}`));D.affixes=(E.affixes||[]).map(e=>({...e,mod:x(e.mod,t,`affix.${e.id}`)}));let A=e.story||{};for(let e of u.values())for(let n of e.events||[])n.enemy&&!c.has(n.enemy)&&t.push(`waves.${e.id}: 怪物 ${n.enemy} 不在 enemies.json`);for(let e of a.values())e.class&&!i.has(e.class)&&t.push(`cards.${e.id}: 職業 ${e.class} 不存在`);return{config:r,classes:i,cards:a,cardRules:o,enemies:c,themeMap:l,stages:u,stageOrder:d,progression:p,talents:v,talentRules:w,branches:y,equipment:D,story:A,warnings:t}}function T(e){let t=e.target||``;return e.type===`skill_mod`?{fire:`🔥`,lightning:`⚡`,wind:`🌪️`,ice:`🧊`,meteor:`☄️`,rift:`🌀`,booger:`🟢`,arrow:`🏹`}[t]||`📜`:e.type===`auto`?{auto_orbs:`🔮`,auto_aura:`✨`,auto_sprite:`🧚`,auto_thunder_cloud:`🌩️`,auto_frost_nova:`❄️`,auto_missile:`🎯`,auto_boomerang:`🪃`,auto_guard:`🛡️`}[e.id]||`⚙️`:{stat_might:`💥`,stat_haste:`⏳`,stat_area:`📖`,stat_swift:`👟`,stat_magnet:`🧲`,stat_precision:`🎯`,stat_vitality:`❤️`,stat_growth:`🌱`}[e.id]||`⭐`}var E={damage:`傷害`,cooldown:`冷卻`,radius:`範圍`,move_speed:`移動速度`,pickup_radius:`拾取範圍`,crit_chance:`暴擊率`,crit_damage:`暴擊傷害`,max_hp:`最大生命`,xp_gain:`經驗獲得`,gold_gain:`金幣獲得`,regen:`每秒回復`,armor:`護甲`,count:`數量`,speed:`速度`,width:`寬度`,length:`長度`,chain:`連鎖次數`,split_count:`分裂數`,split_damage:`分裂傷害`,freeze:`凍結秒數`,duration:`持續時間`,pierce:`貫穿`,revive:`復活次數`,extra_choices:`選卡數`,meteor_count:`隕石數`,slow:`減速`,burn_dps:`燃燒每秒傷害`,burn_time:`燃燒秒數`,range:`射程`,hit_interval:`攻擊間隔`,energy:`所需能量`,free_cast_chance:`免冷卻機率`,low_hp_damage:`低血量傷害`,heal_on_kill:`擊殺回血`,seal_hold_time:`結印時間`,always_crit:`必定暴擊`,chain_falloff:`連鎖不衰減`,auto_cast_interval:`自動施放間隔`,frozen_damage_taken:`凍結時受傷`,kill_heal:`擊殺回血`,heal_power:`回血效果`,heal_base:`基礎回血`,heal_per_hit:`每命中回血`,heal_cap:`回血上限`,smite_damage:`光矛傷害`,smite_count:`光矛數`,zone_dps:`聖域傷害`,zone_heal_ps:`聖域回血`,zone_time:`聖域秒數`,overheal_shield_cap:`護盾上限`,shield_burst:`護盾爆發`,knockback:`擊退`};Object.assign(E,{projectiles:`彈數`,shatter_damage:`碎冰傷害`,energy_cost:`大招能量`,linger_time:`殘留秒數`,linger_dps:`殘留每秒傷害`,linger_slow:`殘留減速`,max_length:`最大長度`,echo_count:`回音次數`,echo_damage:`回音傷害`,wave_damage:`劍氣傷害`,wave_count:`劍氣數`,lifesteal_per_hit:`每擊吸血`,parry_window:`格擋時間`,counter_damage:`反擊傷害`,mine_time:`地雷秒數`,mine_max:`地雷上限`,poison_dps:`毒每秒傷害`,poison_stacks:`毒層數`,poison_spread:`毒擴散`,bounce:`彈跳次數`,big_every:`每幾發強化`,big_mult:`強化倍率`,charge_time:`蓄力時間`,full_charge_hold:`滿蓄保持`,scatter_count:`散射數`,scatter_damage:`散射傷害`,scatter_on_partial:`未滿蓄也散射`,crit:`暴擊率`,full_charge_crit:`滿蓄必暴`,mark_amp:`標記增傷`,mark_spread:`標記擴散`,rain_dps:`箭雨每秒傷害`,rain_radius:`箭雨範圍`,rain_time:`箭雨秒數`,orbit_radius:`環繞半徑`,strikes:`落雷次數`,burst_damage:`爆發傷害`,charges:`充能次數`,pull:`吸引力`,collapse_damage:`坍縮傷害`,overheal_to_damage:`溢補轉傷害`,always_mine:`必定留雷`,mine_chain:`地雷連爆`,poison_pool:`毒池`,pool_radius:`毒池範圍`,pool_time:`毒池秒數`,scatter_recursive:`散射再散射`,all_full_charge:`永遠滿蓄`,fan_deg:`扇形角度`,revives:`復活次數`,choices_per_level:`選卡數`,reroll:`重抽次數`,wind_reflect_ice:`風刃反彈冰`,fire_trail:`火焰足跡`,mirror_slash:`鏡像斬擊`,homing:`追蹤`,return:`回旋`,gem_burst:`寶石爆發`,cheat_death:`免死一次`});var D=new Set([`always_crit`,`chain_falloff`,`scatter_on_partial`,`full_charge_crit`,`always_mine`,`mine_chain`,`poison_pool`,`scatter_recursive`,`all_full_charge`,`wind_reflect_ice`,`fire_trail`,`mirror_slash`,`homing`,`return`,`gem_burst`,`cheat_death`,`overheal_to_damage`,`mark_spread`,`poison_spread`]),O=new Set([`crit`,`linger_slow`,`echo_damage`,`scatter_damage`,`mark_amp`,`lifesteal_per_hit`,`crit_chance`,`free_cast_chance`,`split_damage`,`slow`,`low_hp_damage`,`frozen_damage_taken`]);function k(e,t=``){return e.map(e=>{let n=f[e.stat]||e.stat,r=E[n]||E[e.stat];return r?D.has(n)&&(e.value===!0||e.op===`set`)?r:e.op===`mul`?`${r} ${e.value>=0?`+`:`−`}${Math.round(Math.abs(e.value)*100)}%${t}`:e.op===`add`?`${r} ${e.value>=0?`+`:`−`}${O.has(n)?Math.round(Math.abs(e.value)*100)+`%`:+Math.abs(e.value).toFixed(2)}${t}`:D.has(n)||typeof e.value==`boolean`||typeof e.value!=`number`?r:`${r} ${O.has(n)?Math.round(e.value*100)+`%`:e.value}`:null}).filter(Boolean).join(`，`)}async function A(e=`./data/`,t){let n=t||(async t=>{let n=await fetch(`${e}${t}.json`,{cache:`no-cache`});if(!n.ok)throw Error(`${t}.json 讀取失敗 (${n.status})`);return n.json()}),r={};await Promise.all(u.map(async e=>{try{r[e]=await n(e)}catch(t){if(!d.has(e))throw t;r[e]=null}}));let i=w(r);for(let e of i.warnings)console.warn(`[data]`,e);return i}function j(e){let t=new Map;for(let n of e||[]){let e=f[n.stat]||n.stat,r=`${e}|${n.op||`set`}`,i=t.get(r);n.op===`add`||n.op===`mul`?t.set(r,{s:e,op:n.op,v:(i?.v||0)+Number(n.value||0)}):t.set(r,{s:e,op:`set`,v:n.value})}return t}function ee(e,t,n){return typeof n==`boolean`?n?`有`:`無`:t===`mul`?`${n>=0?`+`:`−`}${Math.round(Math.abs(n)*100)}%`:O.has(e)?`${Math.round(n*100)}%`:t===`add`?`${n>=0?`+`:`−`}${+Math.abs(n).toFixed(2)}`:`${+Number(n).toFixed(2)}`}function M(e,t,n){let r=j(t>0?e.levels?.[t-1]:[]),i=j(e.levels?.[n-1]),a=[];for(let[e,t]of i){let n=E[t.s];if(!n)continue;let i=r.get(e);D.has(t.s)||typeof t.v==`boolean`?i||a.push(`✦ 解鎖：${n}`):i&&i.v===t.v||a.push(i?`${n} ${ee(t.s,t.op,i.v)} → ${ee(t.s,t.op,t.v)}`:`${n} ${ee(t.s,t.op,t.v)}`)}return a.join(`，`)}var N=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.off(e,t)}once(e,t){let n=this.on(e,e=>{n(),t(e)});return n}off(e,t){this.map.get(e)?.delete(t)}emit(e,t){let n=this.map.get(e);if(n)for(let e of[...n])e(t);let r=this.map.get(`*`);if(r)for(let n of[...r])n(e,t)}clear(){this.map.clear()}};function te(){let e=new N,t=new Map,n=null;return{emit(r){r&&r.type&&(r.type===`move`?t.set(r.source||`unknown`,{...r,at:performance.now()}):r.type===`aim`&&(n=r),e.emit(r.type,r),e.emit(`*cmd`,r))},on:(t,n)=>e.on(t,n),move(){let e=performance.now(),n=0,r=0,i=0;for(let[a,o]of t)e-o.at>150?t.delete(a):(n+=o.forward||0,r+=o.strafe||0,i+=o.turn||0);let a=e=>Math.max(-1,Math.min(1,e));return{forward:a(n),strafe:a(r),turn:Math.max(-2,Math.min(2,i))}},aim:()=>n,clearMove:()=>t.clear()}}function ne({bus:e,element:t=window,getContext:n}){let r=new Set,i=0,a=0,o=null,s={x:.5,y:.5},c=null,l=null,u=!1,d=0,f=()=>n?.()||{},p=e=>({x:e.clientX/innerWidth,y:e.clientY/innerHeight}),m=()=>f().skills||[],h=()=>m().filter(e=>!e.ultimate),g=(t,n={})=>e.emit({type:`cast`,skill:t,aim:{...s},source:`keyboard`,t:performance.now(),...n});function _(t,n){let o=t.key.length===1?t.key.toLowerCase():t.key;if(!n){r.delete(o);return}if(t.repeat)return;let s=f();if(/^[1-9]$/.test(o)){if(s.state===`levelup`){e.emit({type:`choose`,index:Number(o),source:`keyboard`,at:performance.now()});return}let t=h();t[Number(o)-1]&&(a=Number(o)-1,e.emit({type:`select`,skill:t[a].id,source:`keyboard`}),s.state===`playing`&&s.classId===`mage`&&g(t[a].id))}else if(o===`Escape`||o===`p`)e.emit({type:s.state===`paused`?`resume`:`pause`,source:`keyboard`});else if(o===` `){t.preventDefault();let e=m().find(e=>e.ultimate);e&&g(e.id)}else if(o===`Shift`&&e.emit({type:`dodge`,source:`keyboard`}),o===`f`&&e.emit({type:`interact`,source:`keyboard`}),o===`r`&&s.state===`levelup`)e.emit({type:`reroll`,source:`keyboard`,at:performance.now()});else{if(o===`x`){let t=s.turnMode||`smooth`;t===`smooth`?i=Math.PI:e.emit({type:`look`,dyaw:Math.PI,fade:t===`fade`,source:`keyboard`})}r.add(o)}}let v=e=>_(e,!0),y=e=>_(e,!1),b=()=>{r.clear(),o=null,u=!1};function x(){let e=h();return e[Math.min(a,e.length-1)]?.id}function S(e){if(e.target.closest?.(`.ui-block`))return;if(s=p(e),e.button===2){o={x:e.clientX,x0:e.clientX,t0:performance.now()};return}if(e.button!==0)return;let t=f(),n=x();n&&t.state===`playing`&&(t.classId===`archer`?c={id:n,t0:performance.now()}:t.classId===`sword`?l=[{...s}]:(g(n),u=!0,d=0))}function C(t){if(s=p(t),e.emit({type:`aim`,x:s.x,y:s.y,source:`keyboard`}),o){let n=t.clientX-o.x;o.x=t.clientX;let r=f().mouseSensitivity??1;e.emit({type:`look`,dyaw:n*.0042*r,source:`keyboard`})}if(l){let t=l[l.length-1];Math.hypot(s.x-t.x,s.y-t.y)>.01&&l.push({...s}),e.emit({type:`charge`,skill:`rift`,path:l,source:`keyboard`})}}function w(e){if(e.button===2){let t=o;o=null,t&&Math.abs(e.clientX-t.x0)<8&&performance.now()-t.t0<350&&f().state===`playing`&&m().some(e=>e.id===`lance`)&&g(`lance`)}else if(e.button===0){if(u=!1,c){let e=f().chargeTime||1.2,t=Math.min(1,(performance.now()-c.t0)/1e3/e);g(c.id,{power:t}),c=null}if(l){let e=l;l=null,g(`rift`,{aim:e.length>1?e[Math.floor(e.length/2)]:{...s},path:e.length>2?e:null})}}}let T=e=>e.preventDefault();return t.addEventListener(`keydown`,v),t.addEventListener(`keyup`,y),window.addEventListener(`blur`,b),t.addEventListener(`pointerdown`,S),t.addEventListener(`pointermove`,C),t.addEventListener(`pointerup`,w),t.addEventListener(`contextmenu`,T),{update(t){let n=(r.has(`w`)||r.has(`ArrowUp`)?1:0)-(r.has(`s`)||r.has(`ArrowDown`)?1:0),a=+!!r.has(`d`)-!!r.has(`a`),o=(r.has(`e`)||r.has(`ArrowRight`)?1:0)-(r.has(`q`)||r.has(`ArrowLeft`)?1:0);if(e.emit({type:`move`,forward:n,strafe:a,turn:o*(f().turnSpeed??1),source:`keyboard`}),i>0){let n=Math.min(i,t*Math.PI/.25);i-=n,e.emit({type:`look`,dyaw:n,source:`keyboard`})}if(u&&f().state===`playing`&&(d+=t,d>=.1&&(d=0,g(x(),{repeat:!0}))),c){let t=f().chargeTime||1.2;e.emit({type:`charge`,skill:c.id,power:Math.min(1,(performance.now()-c.t0)/1e3/t),source:`keyboard`})}},selected:()=>x(),mouse:()=>s,destroy(){t.removeEventListener(`keydown`,v),t.removeEventListener(`keyup`,y),window.removeEventListener(`blur`,b),t.removeEventListener(`pointerdown`,S),t.removeEventListener(`pointermove`,C),t.removeEventListener(`pointerup`,w),t.removeEventListener(`contextmenu`,T)}}}var re=class{constructor(e,t){this.capacity=e,this.items=Array.from({length:e},(e,n)=>{let r=t(n);return r.alive=!1,r.index=n,r}),this.free=Array.from({length:e},(t,n)=>e-1-n),this.active=[]}get count(){return this.active.length}get full(){return this.free.length===0}acquire(){if(!this.free.length)return null;let e=this.items[this.free.pop()];return e.alive=!0,e._slot=this.active.length,this.active.push(e),e}release(e){if(!e.alive)return;e.alive=!1;let t=this.active.pop();t!==e&&(this.active[e._slot]=t,t._slot=e._slot),this.free.push(e.index)}forEach(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n&&e(n)}}clear(){for(let e=this.active.length-1;e>=0;e--)this.release(this.active[e])}};function ie(e=Math.random()*2**32>>>0){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return{seed:e,next:n,range:(e,t)=>e+n()*(t-e),int:(e,t)=>e+Math.floor(n()*(t-e+1)),pick:e=>e[Math.floor(n()*e.length)],chance:e=>n()<e}}var ae=-.6,oe=.15;function se(e,t,n,r){let i=0,a=0,o,s=!1;for(let e=0;e<t.length;e++){let c=t[e];c.stat===n&&(c.target&&c.target!==r||(c.op===`add`?i+=c.value:c.op===`mul`?a+=c.value:c.op===`set`&&(o=c.value,s=!0)))}if(s)return o;if(n===`cooldown`){a=Math.max(ae,a);let t=((e??0)+i)*(1+a);return e?Math.max(oe,t):t}return((e??0)+i)*(1+a)}function ce(e,t,n){let r={},i=new Set(Object.keys(e||{}));for(let e of t)e.target&&e.target!==n||i.add(e.stat);for(let a of i)r[a]=se(e?.[a],t,a,n);return r}var le=class{constructor(e=60,t=4,n=512){this.half=e,this.cell=t,this.n=Math.ceil(e*2/t),this.head=new Int32Array(this.n*this.n),this.next=new Int32Array(n),this.items=Array(n),this.count=0,this.head.fill(-1)}key(e,t){let n=Math.max(0,Math.min(this.n-1,Math.floor((e+this.half)/this.cell)));return Math.max(0,Math.min(this.n-1,Math.floor((t+this.half)/this.cell)))*this.n+n}rebuild(e){this.head.fill(-1),e.length>this.next.length&&(this.next=new Int32Array(e.length*2),this.items=Array(e.length*2)),this.count=0;for(let t of e){let e=this.count++;this.items[e]=t;let n=this.key(t.x,t.z);this.next[e]=this.head[n],this.head[n]=e}}query(e,t,n,r){let i=this.cell,a=this.n,o=Math.max(0,Math.floor((e-n+this.half)/i)),s=Math.min(a-1,Math.floor((e+n+this.half)/i)),c=Math.max(0,Math.floor((t-n+this.half)/i)),l=Math.min(a-1,Math.floor((t+n+this.half)/i));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++)for(let n=this.head[e*a+t];n!==-1;n=this.next[n])if(r(this.items[n]))return}},ue=class{constructor(e,t){this.sim=e,this.stage=t,this.density=t.densityMul??1,this.stageHp=t.hpMul??1,this.streams=[],this.singles=[];for(let e of t.events||[]){let t=e.type||`spawn`;t===`spawn`&&Array.isArray(e.t)?this.streams.push({...e,acc:0,fired:!1}):this.singles.push({...e,type:t,t:Array.isArray(e.t)?e.t[0]:e.t,done:!1})}let n=e.cfg.event_jitter??15;for(let t of this.singles)t.type===`boss`||t.type===`squad`||t.type===`clear_field`||t.reason===`pre_boss`||t.t<=35||(t.t=Math.max(15,t.t+e.rng.range(-n,n)));let r=e.cfg.boss_jitter??[-10,15],i=this.singles.find(e=>e.type===`boss`);if(i&&r){let t=e.rng.range(r[0],r[1]),n=i.t;for(let e of this.singles)(e.type===`boss`||e.type===`clear_field`||e.reason===`pre_boss`||e.t>=n)&&(e.t+=t)}for(let t of this.streams)if(t.surge){let n=e.rng.range(-10,10);t.t=[Math.max(5,t.t[0]+n),t.t[1]+n]}let a=this.singles.find(e=>e.type===`boss`)?.t??1/0;for(let e of this.singles)e.type!==`boss`&&e.type!==`clear_field`&&e.reason!==`pre_boss`&&(e.t=Math.min(e.t,a-4));this.singles.sort((e,t)=>e.t-t.t),this.hasBoss=this.singles.some(e=>e.type===`boss`),this.bossTime=this.singles.find(e=>e.type===`boss`)?.t??1/0,this.rules=e.cfg.no_downtime_rules||{}}alive(e){let t=0;for(let n of this.sim.enemies.active)n.type===e&&t++;return t}hp(e){return(e.hpMul??1)*this.stageHp}minEnemies(e){let t=this.stage.min_enemies_curve||this.rules.min_enemies_curve,n;if(!t?.length)n=e>=this.bossTime?this.rules.boss_min_enemies:this.rules.min_enemies_on_field;else if(e<=t[0][0])n=t[0][1];else{n=t[t.length-1][1];for(let r=1;r<t.length;r++)if(e<=t[r][0]){let[i,a]=t[r-1],[o,s]=t[r];n=Math.round(a+(s-a)*(e-i)/(o-i||1));break}}let r=this.sim.enemies.active.find(e=>e.boss),i=r?.def.phase_overrides?.[r.phase]?.min_enemies;return i?Math.max(n||0,i):n}update(e,t){let n=this.sim,r=null;for(let i of this.streams){let[a,o]=i.t;if(i.count!=null||i.pattern===`burst`&&i.rate&&o-a<=1.5){if(!i.fired&&t>=a){i.fired=!0;let e=Math.round((i.count??i.rate*Math.max(1,o-a))*this.density),t=n.player.yaw+n.rng.range(-.9,.9);for(let r=0;r<e;r++){let e=i.pattern===`ring`?{pattern:`ring`,force:!0}:{angle:t+n.rng.range(-.4,.4),dist:n.rng.range(20,27),force:!0};n.spawnEnemy(i.enemy,{hpMul:this.hp(i),xpMul:i.xpMul??1,...e})}n.bus.emit(`wave:burst`,{enemy:i.enemy,count:e,pattern:i.pattern})}continue}if(t<a||t>=o)continue;if(i.max_alive!=null&&this.alive(i.enemy)>=i.max_alive){i.acc=0;continue}i.surge&&!i.fired&&(i.fired=!0,this.lastSpecial=t,n.bus.emit(`wave:surge`,{enemy:i.enemy,duration:o-a,pattern:i.pattern}));let s=n.data.enemies.get(i.enemy)?.behavior;!i.surge&&i.max_alive==null&&s!==`suicide`&&s!==`ranged`&&(!r||(i.rate??0)>(r.rate??0))&&(r=i);let c=(t-a)/Math.max(.001,o-a),l=(i.rate+((i.rate_end??i.rate)-i.rate)*c)*this.density;for(i.acc+=l*e;i.acc>=1;){if(--i.acc,n.enemies.count>=n.maxEnemies||i.max_alive!=null&&this.alive(i.enemy)>=i.max_alive){i.acc=0;break}n.spawnEnemy(i.enemy,{hpMul:this.hp(i),xpMul:i.xpMul??1,pattern:i.pattern})}}let i=this.minEnemies(t),a=n.enemies.active.some(e=>e.boss),o=Math.max(0,(i||0)-n.enemies.count);this.topupAcc=Math.min((this.topupAcc||0)+e*(this.rules.topup_per_second??8)*(a?1:o>30?1.6:1),12),r&&(this.lastTopup=r);let s=r||this.lastTopup;if(i&&s&&n.enemies.count<i)for(;n.enemies.count<i&&this.topupAcc>=1&&(--this.topupAcc,n.spawnEnemy(s.enemy,{hpMul:this.hp(s),xpMul:s.xpMul??1,pattern:`front_arc`})););if(this.lastSpecial??=0,t>20&&t<this.bossTime-12&&t-this.lastSpecial>(this.rules.max_seconds_without_event??28)&&s){this.lastSpecial=t;let e=n.player.yaw+n.rng.range(-1.2,1.2);for(let t=0;t<14;t++)n.spawnEnemy(s.enemy,{hpMul:this.hp(s),xpMul:s.xpMul??1,angle:e+n.rng.range(-.35,.35),dist:n.rng.range(18,24),force:!0});n.bus.emit(`wave:surge`,{enemy:s.enemy,mini:!0})}if(!this.firstChestGiven&&t>42&&(this.firstChestGiven=!0,!n.stats.chestsOpened&&!n.gems.active.some(e=>e.kind===`chest`))){let e=n.player;n.dropGem(e.x-Math.sin(e.yaw)*5,e.z-Math.cos(e.yaw)*5,0,`chest`,{source:`event`,quality:`bronze`}),n.bus.emit(`event:chest`,{reason:`first`})}for(let e of this.singles)if(!(e.done||t<e.t)){if(e.done=!0,e.type!==`clear_field`&&e.type!==`squad`&&(this.lastSpecial=t),e.type===`elite`||e.type===`boss`){let t=e.type===`boss`?15:n.data.enemies.get(e.enemy)?.behavior===`wander`?12:20,r=n.player.yaw+n.rng.range(-.25,.25);if(e.type===`boss`){let e=n.player,i=t=>Math.hypot(e.x-Math.sin(r)*t,e.z-Math.cos(r)*t)<n.arena-3;for(;t>9&&!i(t);)--t;i(t)||(r=Math.atan2(e.x,e.z),t=12),n.introHold=n.time+2.2;for(let e of n.zones.active)e.kind===`defend`&&!e.done&&(e.done=!0,e.life=e.t)}let i=n.spawnEnemy(e.enemy,{hpMul:this.hp(e),force:!0,angle:r,dist:t}),a=i?.def.hp_scaling;if(a){let e=a.per_level_over||{},t=Math.min(a.max_mul??1,(a.base_mul??1)+(a.per_evolution??0)*n.cards.evolved.size+(e.mul??0)*Math.max(0,n.player.level-(e.level??0)));i.maxHp=Math.max(1,Math.round(i.maxHp*t)),i.hp=i.maxHp,i.hpScale=t}i&&(i.drops=e.drops||i.def.drops,n.bus.emit(e.type===`boss`?`boss:spawn`:`elite:spawn`,{id:i.id,enemy:e.enemy,name:i.def.name,x:i.x,z:i.z})),i&&e.type===`boss`&&n.cfg.no_downtime_rules?.reward_pacing?.flush_on_boss_spawn&&n.later(2.5,()=>{n.flushPending=!0}),e.type===`boss`&&n.cfg.pre_boss_heal&&n.healPlayer(n.player.maxHp*n.cfg.pre_boss_heal,{src:`boss`})}else if(e.type===`event`)n.spawnEvent(e.kind,e);else if(e.type===`chest`){let t=n.player;n.dropGem(t.x-Math.sin(t.yaw)*5,t.z-Math.cos(t.yaw)*5,0,`chest`,{source:e.reason||`event`,quality:e.quality||null}),n.bus.emit(`event:chest`,{reason:e.reason,quality:e.quality})}else e.type===`clear_field`?n.clearField(e.keep??20):e.type===`squad`&&this.squad(e)}}squad(e){let t=this.sim,n=t.player,r=e.count??3;if(e.max_alive!=null&&(r=Math.min(r,Math.max(0,e.max_alive-t.enemies.active.filter(t=>t.type===e.enemy).length))),r<=0)return;let i=e.pattern===`ring`,a=n.yaw+(i?0:t.rng.range(-.6,.6)),o=e.spread??6,s=n.x-Math.sin(a)*20,c=n.z-Math.cos(a)*20,l=Math.hypot(s,c),u=Math.max(4,t.arena-3-o);l>u&&(s*=u/l,c*=u/l);let d=[];for(let a=0;a<r;a++){let l=i?{angle:n.yaw+a/r*Math.PI*2,dist:20}:(()=>{let e=a/r*Math.PI*2+t.rng.range(-.4,.4),n=o*(.5+.5*t.rng.next());return{x:s+Math.cos(e)*n,z:c+Math.sin(e)*n}})(),u=t.spawnEnemy(e.enemy,{hpMul:this.hp(e),xpMul:e.xpMul??1,force:!0,...l});u&&d.push(u.id)}t.bus.emit(`wave:squad`,{enemy:e.enemy,count:d.length}),d.length&&t.trackSquad(d)}},de=e=>e===`stat`?`passive`:`active`,fe=class{constructor(e,t,n,r=0){this.data=e,this.classId=t,this.rng=n,this.owned=new Map,this.evolved=new Set,this.extraChoices=r,this.offers=0,this.rules=e.cardRules||{},this.recent=new Map}slotsUsed(e){let t=0;for(let n of this.owned.keys())de(this.data.cards.get(n)?.type)===e&&t++;return t}slotLimit(e){return this.data.config.slots?.[e]??6}classSkillIds(){return new Set((this.data.classes.get(this.classId)?.skills||[]).map(e=>e.id))}replacedBy(e){for(let t of this.evolved)if(this.data.cards.get(t)?.replaces===e)return t;return null}eligible(){let e=[];for(let t of this.data.cards.values()){if(t.type===`evolution`||t.hidden||t.class&&t.class!==this.classId||t.type===`skill_mod`&&t.target&&!this.classSkillIds().has(t.target))continue;let n=this.owned.get(t.id)||0;n>=t.maxLevel||this.replacedBy(t.id)||n===0&&this.slotsUsed(de(t.type))>=this.slotLimit(de(t.type))||e.push(t)}return e}weightOf(e,t){let n=e.weight??1;this.owned.has(e.id)&&(n*=this.rules.owned_weight_mult??2);let r=this.rules.new_auto_weight_mult_after_level;return r&&e.type===`auto`&&!this.owned.has(e.id)&&t>=r.level&&(n*=r.mult),n*=(this.rules.recent_weight_mult??.45)**(this.recent.get(e.id)||0),n}pickWeighted(e,t){let n=e.reduce((e,n)=>e+this.weightOf(n,t),0),r=this.rng.next()*n;for(let n=0;n<e.length;n++)if(r-=this.weightOf(e[n],t),r<=0)return e.splice(n,1)[0];return e.pop()}roll(e=1){let t=this.eligible(),n=(this.data.config.cards_per_choice??3)+this.extraChoices,r=[];if(this.offers===0)for(let[i,a]of[[`skill_mod`,2],[`auto`,1]])for(let o=0;o<a;o++){let a=t.filter(e=>e.type===i);if(!a.length||r.length>=n)continue;let o=this.pickWeighted(a,e);t.splice(t.indexOf(o),1),r.push(o)}let i=e=>{if(e&&r.length<n&&!r.includes(e)){let n=t.indexOf(e);n>=0&&t.splice(n,1),r.push(e)}};if(this.offers>0&&this.rules.evolution_path_offer&&i([...this.owned].filter(([e])=>this.evoPath().has(e)&&this.data.cards.get(e)?.type===`skill_mod`).map(([e,n])=>({c:t.find(t=>t.id===e),lv:n})).filter(e=>e.c).sort((e,t)=>t.lv-e.lv)[0]?.c),this.offers>0&&this.rules.evolution_stat_offer)for(let e of this.data.cards.values()){if(e.type!==`evolution`||this.evolved.has(e.id)||e.class&&e.class!==this.classId)continue;let n=e.requires||[];if(n.some(e=>this.data.cards.get(e.id)?.type===`skill_mod`&&(this.owned.get(e.id)||0)>=4))for(let e of n)this.data.cards.get(e.id)?.type===`stat`&&(this.owned.get(e.id)||0)<(e.level??1)&&i(t.find(t=>t.id===e.id))}for(;r.length<n&&t.length;)r.push(this.pickWeighted(t,e));for(let e=r.length-1;e>0;e--){let t=Math.floor(this.rng.next()*(e+1));[r[e],r[t]]=[r[t],r[e]]}this.offers++;for(let[e,t]of this.recent){let n=t*.5;n<.2?this.recent.delete(e):this.recent.set(e,n)}for(let e of r)this.recent.set(e.id,(this.recent.get(e.id)||0)+1);let a=this.rules.rarity||{rare:.14,epic:.03},o=r.map(e=>{let t=this.owned.get(e.id)||0,n=e.maxLevel-t,r=1,i=`common`;if(this.offers>1&&n>=2&&e.type!==`fallback`){let e=this.rng.next();e<a.epic&&n>=3?(r=3,i=`epic`):e<a.epic+a.rare&&(r=2,i=`rare`)}return{id:e.id,card:e,level:t+r,from:t,steps:r,rarity:i}});if(!o.length)for(let e of this.data.config.full_build_fallback||[{id:`_heal`,name:`回復藥水`,desc:`回復 30 生命`,effect:{heal:30}},{id:`_gold`,name:`金幣袋`,desc:`金幣 +25`,effect:{gold:25}}])o.push({id:e.id,card:{...e,type:`fallback`,icon:e.effect?.heal?`🍗`:`💰`},level:1});return o}add(e,t=1){let n=this.data.cards.get(e);return n?(this.recent.delete(e),this.owned.set(e,Math.min(n.maxLevel,(this.owned.get(e)||0)+t)),!0):!1}availableEvolution(){for(let e of this.data.cards.values()){if(e.type!==`evolution`||this.evolved.has(e.id)||e.class&&e.class!==this.classId)continue;let t=e.requires||[];if(t.length&&t.every(e=>(this.owned.get(e.id)||0)>=(e.level??1)))return e}return null}evoPath(){if(!this._evoPath){this._evoPath=new Set;for(let e of this.data.cards.values())if(e.type===`evolution`&&(!e.class||e.class===this.classId))for(let t of e.requires||[])this._evoPath.add(t.id)}return this._evoPath}chestUpgrades(e=1){let t=this.evoPath(),n=[];for(let r=0;r<e;r++){let e=[...this.owned].filter(([e,t])=>t<(this.data.cards.get(e)?.maxLevel??5)&&!this.replacedBy(e)).map(([e])=>e);if(!e.length)break;let r=e.filter(e=>t.has(e)&&this.data.cards.get(e)?.type===`skill_mod`),i=r.length?r[0]:e[Math.floor(this.rng.next()*e.length)];this.add(i),n.push({id:i,level:this.owned.get(i),card:this.data.cards.get(i)})}return n}evolve(e){this.evolved.add(e)}mods(){let e=[];for(let[t,n]of this.owned){let r=this.data.cards.get(t);r&&e.push(...r.levels[n-1]||[])}for(let t of this.evolved)e.push(...this.data.cards.get(t)?.levels[0]||[]);return e}autoWeapons(){return[...this.owned.keys()].map(e=>this.data.cards.get(e)).filter(e=>e?.type===`auto`&&e.weapon)}summary(){return[...this.owned].map(([e,t])=>({id:e,level:t,card:this.data.cards.get(e)}))}};function pe(e,t){if(Array.isArray(e))return e[Math.min(t-1,e.length-1)];let{base:n=5,add:r=3,growth:i=1.12}=e||{};return Math.round((n+r*(t-1))*i**(t-1))}var me=(e,t)=>Math.atan2(e,t);function he(e,t){let n=e.player,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1;return{dx:r/a,dz:i/a,d:a}}function ge(e){let t=e.player;return{x:t.x-Math.sin(t.yaw)*.8+Math.cos(t.yaw)*.5,z:t.z-Math.cos(t.yaw)*.8-Math.sin(t.yaw)*.5}}function _e(e,t,n){let r=Math.cos(n),i=Math.sin(n);return{dx:e*r-t*i,dz:e*i+t*r}}var ve={fire:{cast(e,t,{target:n}){let{dx:r,dz:i,d:a}=he(e,n),o=ge(e),s=Math.max(1,Math.round(t.count||1));for(let n=0;n<s;n++){let c=_e(r,i,(n-(s-1)/2)*.16);e.spawnProjectile({skill:`fire`,x:o.x,z:o.z,y:1.1,vx:c.dx*(t.speed||22),vz:c.dz*(t.speed||22),damage:t.damage,radius:t.radius,size:.7,maxDist:Math.min(t.range||40,Math.max(6,a+1.5)),explodeOnEnd:!0,knock:8,life:3,onExplode:(e,n)=>{t.burn_dps&&e.spawnZone({kind:`burn`,x:n.x,z:n.z,r:t.radius*.8,damage:Math.round(t.burn_dps*.5),tick:.5,life:t.burn_time||3,skill:`fire`});let r=Math.round(t.split_count||0);for(let i=0;i<r;i++){let a=i/r*Math.PI*2+e.rng.next();e.spawnProjectile({skill:`fire`,x:n.x,z:n.z,y:1,vx:Math.cos(a)*9,vz:Math.sin(a)*9,damage:t.damage*(t.split_damage??.4),radius:t.radius*.45,size:.4,maxDist:4.5,explodeOnEnd:!0,knock:4,life:1})}}})}}},lightning:{cast(e,t,{target:n}){let r=n.enemy&&n.enemy.alive?n.enemy:e.nearestEnemy(n.x,n.z,5),i=[],a=new Set,o=!!t.always_crit,s=t.damage,c=n.x,l=n.z;r&&(c=r.x,l=r.z),i.push({x:c,z:l}),r&&(a.add(r.id),e.damageEnemy(r,s,{skill:`lightning`,alwaysCrit:o})),e.damageArea(c,l,Math.max(1.2,t.radius||0),Math.round(s*.25),{skill:`lightning`,knock:3});for(let n=0;n<Math.round(t.chain||0)&&r;n++){let n=e.nearestEnemy(r.x,r.z,8,e=>!a.has(e.id));if(!n)break;s*=t.chain_falloff??.85,a.add(n.id),i.push({x:n.x,z:n.z}),e.damageEnemy(n,s,{skill:`lightning`,alwaysCrit:o}),r=n}e.bus.emit(`fx:lightning`,{points:i})}},wind:{cast(e,t,{target:n}){let{dx:r,dz:i}=he(e,n),a=ge(e),o=Math.max(1,Math.round(t.count||1));for(let n=0;n<o;n++){let s=_e(r,i,(n-(o-1)/2)*.25);e.spawnProjectile({skill:`wind`,x:a.x,z:a.z,y:1.2,vx:s.dx*t.speed,vz:s.dz*t.speed,damage:t.damage,size:Math.max(.8,(t.width||3)/2),pierce:t.pierce??99,maxDist:t.range||40,knock:9,life:2,angle:me(s.dx,s.dz)})}}},ice:{cast(e,t,{target:n}){let r=e.player,{dx:i,dz:a,d:o}=he(e,n),s=0,c=1/0;e.grid.query(r.x,r.z,8,e=>{let t=Math.hypot(e.x-r.x,e.z-r.z);t<3.5+e.r*.5&&s++,c=Math.min(c,t-e.r)});let l=s>=2||c<2.5;if(l){let n=4.8;e.grid.query(r.x,r.z,6.8,i=>{let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||.01;if(!(s>n+i.r)){if(i.frozen=Math.max(i.frozen,(t.freeze||3)*(1-(i.def.freeze_resist??(i.boss?.75:0)))),i.frozenAmp=t.frozen_damage_taken||0,!i.boss){let e=Math.max(0,n-s)+.5;i.x+=a/s*e,i.z+=o/s*e}e.damageEnemy(i,t.damage,{skill:`ice`,noCrit:!0})}}),e.bus.emit(`fx:nova`,{x:r.x,z:r.z,r:n,color:0x9fe6ff})}let u=l?2.5:Math.max(6,Math.min(28,o)),d=r.x+i*u,f=r.z+a*u,p=t.length||t.width||11,m=Math.atan2(i,-a),h=Math.cos(m),g=Math.sin(m),_=0;e.grid.query(d,f,p/2+4,n=>{let r=n.x-d,i=n.z-f,a=r*h+i*g,o=-r*g+i*h;Math.abs(a)<p/2+n.r&&Math.abs(o)<3+n.r&&(n.frozen=Math.max(n.frozen,(t.freeze||3)*(1-(n.def.freeze_resist??(n.boss?.75:0)))),n.frozenAmp=t.frozen_damage_taken||0,_++,e.damageEnemy(n,t.damage,{skill:`ice`,noCrit:!0}))}),e.spawnZone({kind:`icewall`,x:d,z:f,w:p,angle:m,life:t.duration||5,skill:`ice`}),e.bus.emit(`fx:ice`,{x:d,z:f,w:p,angle:m,frozen:_})}},meteor:{cast(e,t,{target:n}){t.invuln&&(e.player.invuln=Math.max(e.player.invuln||0,t.invuln));let r=Math.max(1,Math.round(t.meteor_count||1)),i=t.delay??.9;for(let a=0;a<r;a++){let r=n.x+(a?e.rng.range(-8,8):0),o=n.z+(a?e.rng.range(-8,8):0),s=i+a*.25;e.bus.emit(`fx:meteor_warn`,{x:r,z:o,r:t.radius,delay:s}),e.spawnProjectile({skill:`meteor`,x:r+12,z:o-10,y:40,vx:-12/s,vz:10/s,vy:-40/s,damage:t.damage,radius:t.radius,size:3,life:s,explodeOnEnd:!0,knock:22,pierceExplode:!0})}}},rift:{cast(e,t,{target:n,path:r}){let i=e.player,a=r&&r.length>=2?r:null;if(!a){let{dx:r,dz:o}=he(e,n),s=Math.min(18,Math.hypot(n.x-i.x,n.z-i.z)),c=i.x+r*s,l=i.z+o*s,u=Math.min(8,(t.max_length||14)/2);a=[{x:c-o*u,z:l+r*u},{x:c+o*u,z:l-r*u}]}let o=Te(a,t.max_length||14,r?i:null),s=ye(e,t,o,t.damage,!0);e.bus.emit(`fx:rift`,{points:o,hits:s});for(let n=1;n<=Math.round(t.echo_count||0);n++)e.later(.3*n,()=>{let n=ye(e,t,o,t.damage*(t.echo_damage??.5),!1);e.bus.emit(`fx:rift`,{points:o,hits:n,echo:!0})});t.linger_time&&e.spawnZone({kind:`rift_linger`,x:o[0].x,z:o[0].z,r:0,points:o,hw:(t.width||1.8)/2,life:t.linger_time,tick:.5,damage:(t.linger_dps||10)*.5,slow:t.linger_slow||0,pull:t.pull||0,collapse:t.collapse_damage||0,skill:`rift`});let c=Math.round(t.wave_count||0);if(c){let{dx:r,dz:i}=he(e,n),a=ge(e);for(let n=0;n<c;n++){let o=_e(r,i,(n-(c-1)/2)*.22);e.spawnProjectile({skill:`rift_wave`,x:a.x,z:a.z,y:1.1,vx:o.dx*26,vz:o.dz*26,damage:t.wave_damage||18,size:1.1,pierce:99,maxDist:22,life:1.2,knock:6})}}t.parry_window&&(i.parryT=t.parry_window,i.parryDmg=t.counter_damage||20,e.bus.emit(`player:parry`,{on:!0,t:t.parry_window}))}},booger:{cast(e,t,{target:n}){let{dx:r,dz:i,d:a}=he(e,n),o=ge(e),s=Math.max(1,Math.round(t.projectiles||1));e.boogerN=(e.boogerN||0)+1;let c=t.big_every&&e.boogerN%Math.round(t.big_every)===0;for(let n=0;n<s;n++){let l=_e(r,i,(n-(s-1)/2)*.1),u=a*(1+(n?(e.rng.next()-.5)*.15:0)),d=Math.max(.25,u/t.speed);e.spawnProjectile({skill:`booger`,x:o.x,z:o.z,y:1.1,vx:l.dx*t.speed,vz:l.dz*t.speed,vy:9.8*d/2-1.1/d,gravity:9.8,damage:t.damage*(c?t.big_mult||3:1),radius:t.radius*(c?2:1),size:c?.9:.45,big:c,life:3,explodeOnEnd:!0,knock:c?10:5,status:be(t),onExplode:(e,n)=>xe(e,t,n,Math.round(t.bounce||0))})}}},arrow:{cast(e,t,{target:n,power:r=1}){let{dx:i,dz:a}=he(e,n),o=ge(e),s=t.all_full_charge||r>=(t.full_charge_hold?.85:.98),c=s?1:r;if(s&&t.full_charge_aim_assist_deg){let n=e.enemies.active.find(e=>e.boss&&!e.dying);if(n){let r=he(e,n);Math.acos(Math.max(-1,Math.min(1,r.dx*i+r.dz*a)))<=t.full_charge_aim_assist_deg*Math.PI/180&&(i=r.dx,a=r.dz)}}let l=t.damage_full?t.damage+(t.damage_full-t.damage)*c:t.damage*(.3+.7*c),u=(t.speed||60)*(.6+.4*c),d=Math.max(1,Math.round(t.projectiles||1)),f=(t.fan_deg??15)*Math.PI/180,p=t.scatter_count&&(s||t.scatter_on_partial&&c>=.5),m=t.mark_amp?{mark:t.mark_amp,markSpread:t.mark_spread}:null;for(let n=0;n<d;n++){let r=d>1?_e(i,a,(n/(d-1)-.5)*f):{dx:i,dz:a},c=n===0;e.spawnProjectile({skill:`arrow`,x:o.x,z:o.z,y:1.3,vx:r.dx*u,vz:r.dz*u,damage:l*(c?1:.6),size:s?.8:.5,pierce:s?t.pierce_full??99:t.pierce||0,maxDist:t.range||60,life:2,full:s,knock:s?10:5,radius:s?t.radius||3:p?.01:0,pierceExplode:!0,explodeOnEnd:s||p,alwaysCrit:s&&!!t.full_charge_crit,status:m,onExplode:(e,n)=>{p&&Se(e,t,n,l,+!!t.scatter_recursive,m),s&&c&&t.rain_time&&e.spawnZone({kind:`rain`,x:n.x,z:n.z,r:t.rain_radius||3.5,life:t.rain_time,tick:.25,damage:(t.rain_dps||20)*.25,skill:`arrow_rain`})}})}}},lance:{cast(e,t,{target:n}){let{dx:r,dz:i}=he(e,n),a=ge(e);e.spawnProjectile({skill:`lance`,x:a.x,z:a.z,y:1.2,vx:r*(t.speed||40),vz:i*(t.speed||40),damage:t.damage,size:Math.max(.6,(t.width||1.6)/2),pierce:t.pierce??99,maxDist:t.range||30,knock:6,life:1.5,angle:me(r,i)})}},holy:{cast(e,t){let n=e.player,r=t.radius||6,i=e.damageArea(n.x,n.z,r,t.damage,{skill:`holy`,knock:t.knockback??4});e.bus.emit(`fx:holy`,{x:n.x,z:n.z,r,hits:i});let a=(t.heal_base||0)+Math.min(t.heal_cap??8,i*(t.heal_per_hit||0));a>0&&e.healPlayer(a,{src:`holy`});let o=Math.round(t.smite_count||0);if(o&&t.smite_damage&&we(e,t,o),t.zone_time){let i=r*.6*(t.zone_radius_mul||1);if(t.zone_follow)for(let t of e.zones.active)t.kind===`sanctum`&&t.follow&&(t.life=t.t);e.spawnZone({kind:`sanctum`,x:n.x,z:n.z,r:i,life:t.zone_time,tick:.5,damage:(t.zone_dps||0)*.5,heal:(t.zone_heal_ps||0)*.5,slow:t.zone_slow||0,follow:!!t.zone_follow,skill:`holy`})}if(t.echo){let i=n.x,a=n.z;e.later(t.echo,()=>{let n=e.damageArea(i,a,r,t.damage*.5,{skill:`holy`,knock:(t.knockback??4)*.5});e.bus.emit(`fx:holy`,{x:i,z:a,r,hits:n,echo:!0})})}}},dimension_sever:{cast(e,t){let n=e.player,r=t.radius||14,i=Math.max(1,Math.round(t.slashes||1)),a=t.delay??.6,o=i=>{let a=n.x,o=n.z,s=n.yaw+i%2*Math.PI/4,c={dx:-Math.sin(s),dz:-Math.cos(s)},l=[[{x:a-c.dx*r,z:o-c.dz*r},{x:a+c.dx*r,z:o+c.dz*r}],[{x:a-c.dz*r,z:o+c.dx*r},{x:a+c.dz*r,z:o-c.dx*r}]];for(let n of l)ye(e,{width:t.width||2},n,t.damage,!1,`dimension_sever`);t.burst_radius&&t.burst_damage&&e.damageArea(a,o,t.burst_radius,t.burst_damage,{skill:`dimension_sever`,knock:6}),e.bus.emit(`fx:ult`,{skill:`dimension_sever`,x:a,z:o,yaw:s,r,slash:i%2,width:t.width||2,burst:t.burst_radius||0})};for(let t=0;t<i;t++)e.later(a+t*.4,()=>o(t))}},booger_barrage:{cast(e,t){let n=e.player,r=Math.max(1,Math.round(t.count||20)),i=t.duration??2,a=t.area_radius||12,o=t.radius||2.5,s=[];e.grid.query(n.x,n.z,a,e=>{!e.dying&&Math.hypot(e.x-n.x,e.z-n.z)<a&&s.push(e)});let c=[];for(let l=0;l<r;l++){let u,d;if(s.length&&e.rng.next()<.75){let t=s[Math.floor(e.rng.next()*s.length)];u=t.x+e.rng.range(-1,1),d=t.z+e.rng.range(-1,1)}else{let t=e.rng.next()*Math.PI*2,r=Math.sqrt(e.rng.next())*a;u=n.x+Math.cos(t)*r,d=n.z+Math.sin(t)*r}let f=.55+i*l/r;c.push({x:u,z:d,delay:f,r:o}),e.later(f,()=>e.damageArea(u,d,o,t.damage,{skill:`booger_barrage`,knock:9}))}e.bus.emit(`fx:ult`,{skill:`booger_barrage`,r:a,drops:c})}},sun_arrow:{cast(e,t,{target:n}){let r=e.player,{dx:i,dz:a}=he(e,n),o=t.range||60,s=t.width||5,c=Math.max(.25,t.delay??.4),l=r.x,u=r.z,d={x:l+i,z:u+a},f={x:l+i*o,z:u+a*o};e.bus.emit(`fx:ult`,{skill:`sun_arrow`,x:l,z:u,yaw:Math.atan2(-i,-a),w:s,len:o}),e.later(c,()=>ye(e,{width:s},[d,f],t.damage,!1,`sun_arrow`))}},angel_descent:{cast(e,t){let n=e.player,r=t.duration||6,i=.5;n.invuln=Math.max(n.invuln,t.invuln||0),e.spawnZone({kind:`sanctum`,x:n.x,z:n.z,r:t.radius||8,life:r,tick:i,follow:!0,damage:(t.dps||25)*i,heal:n.maxHp*(t.heal_pct||.3)/(r/i),skill:`angel_descent`,angel:!0}),e.bus.emit(`fx:ult`,{skill:`angel_descent`,life:r,r:t.radius||8})}}};function ye(e,t,n,r,i,a=`rift`){let o=e.player,s=(t.width||1.8)/2,c=new Set,l=0;for(let i=1;i<n.length;i++){let u=n[i-1],d=n[i],f=(u.x+d.x)/2,p=(u.z+d.z)/2,m=Math.hypot(d.x-u.x,d.z-u.z);e.grid.query(f,p,m/2+s+2,n=>{if(!(c.has(n.id)||n.dying)&&Ce(n.x,n.z,u,d)<s+n.r){c.add(n.id);let i=r,s=t.lifesteal_per_hit||0;s&&l<6&&(l++,o.hp>=o.maxHp&&t.overheal_to_damage?i+=s*6:o.hp=Math.min(o.maxHp,o.hp+s)),e.damageEnemy(n,i,{skill:a,kx:(n.x-f)*.5,kz:(n.z-p)*.5})}})}return c.size}function be(e){return e.poison_dps?{poison:e.poison_dps,stacks:Math.round(e.poison_stacks||3),spread:!!e.poison_spread}:null}function xe(e,t,n,r){let i=Math.round(t.split_count||0);for(let r=0;r<i;r++){let a=r/i*Math.PI*2+e.rng.next();e.spawnProjectile({skill:`booger`,x:n.x,z:n.z,y:.8,vx:Math.cos(a)*6,vz:Math.sin(a)*6,vy:4,gravity:9.8,damage:t.damage*(t.split_damage??.3),radius:t.radius*.5,size:.3,life:1.5,explodeOnEnd:!0,knock:3,status:n.status})}if(r>0&&n.lastHits){let i=e.nearestEnemy(n.x,n.z,9,e=>Math.hypot(e.x-n.x,e.z-n.z)>t.radius*.8);if(i){let a=i.x-n.x,o=i.z-n.z,s=Math.max(.2,(Math.hypot(a,o)||1)/18);e.spawnProjectile({skill:`booger`,x:n.x,z:n.z,y:.6,vx:a/s,vz:o/s,vy:9.8*s/2-.6/s,gravity:9.8,damage:n.damage,radius:n.radius,size:n.size,life:2,explodeOnEnd:!0,knock:5,status:n.status,onExplode:(e,n)=>xe(e,t,n,r-1)})}}if(t.mine_time&&(t.always_mine||!n.lastHits)){let r=e.zones.active.filter(e=>e.kind===`mine`);r.length>=(t.mine_max||6)&&(r[0].life=r[0].t),e.spawnZone({kind:`mine`,x:n.x,z:n.z,r:1.2,life:t.mine_time,damage:t.damage*1.5,blast:t.radius*1.3,chain:!!t.mine_chain,status:n.status,skill:`booger`})}t.poison_pool&&e.spawnZone({kind:`pool`,x:n.x,z:n.z,r:t.pool_radius||3,life:t.pool_time||4,tick:.5,status:n.status||be(t),skill:`booger`})}function Se(e,t,n,r,i,a){let o=Math.round(t.scatter_count||0);for(let s=0;s<o;s++){let c=s/o*Math.PI*2+e.rng.next()*.3;e.spawnProjectile({skill:`arrow`,x:n.x,z:n.z,y:1.2,vx:Math.cos(c)*30,vz:Math.sin(c)*30,damage:r*(t.scatter_damage??.35),size:.4,maxDist:10,life:1,status:a,radius:i>0?.01:0,pierceExplode:!0,explodeOnEnd:i>0,onExplode:i>0?(e,n)=>Se(e,{...t,scatter_count:Math.max(2,Math.round(o/2))},n,r*(t.scatter_damage??.35),i-1,a):null})}}function Ce(e,t,n,r){let i=r.x-n.x,a=r.z-n.z,o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-n.x)*i+(t-n.z)*a)/o));return Math.hypot(e-(n.x+i*s),t-(n.z+a*s))}function we(e,t,n){let r=e.player,i=[];for(let t of e.enemies.active)t.dying||Math.hypot(t.x-r.x,t.z-r.z)>(t.boss?25:20)||i.push(t);i.sort((e,t)=>+!!t.boss-!!e.boss||t.hp-e.hp);let a={skill:`holy_smite`,killHeal:t.smite_kill_heal||0};for(let o of i.slice(0,n))t.smite_aoe_radius?e.damageArea(o.x,o.z,t.smite_aoe_radius,t.smite_damage,{...a,knock:6}):e.damageEnemy(o,t.smite_damage,a),e.bus.emit(`fx:smite`,{x:o.x,z:o.z,fromX:r.x,fromZ:r.z,r:t.smite_aoe_radius||0})}function P(e,t){let n=Math.atan2(-Math.sin(t),-Math.cos(t)),r=1/0,i=-1/0;for(let t of e){let e=Math.atan2(t.ux,t.uz)-n,a=Math.atan2(Math.sin(e),Math.cos(e));a<r&&(r=a),a>i&&(i=a)}return e.length?i-r:0}function Te(e,t,n){let r=[0],i=(e,t)=>{if(!n)return Math.hypot(t.x-e.x,t.z-e.z);let r=Math.hypot(e.x-n.x,e.z-n.z),i=Math.hypot(t.x-n.x,t.z-n.z),a=Math.atan2(t.x-n.x,t.z-n.z)-Math.atan2(e.x-n.x,e.z-n.z);for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return Math.abs(a)*(r+i)/2+Math.abs(i-r)*.25};for(let t=1;t<e.length;t++)r.push(r[t-1]+i(e[t-1],e[t]));let a=r[r.length-1];if(a<=t)return e.slice();let o=(a-t)/2,s=o+t,c=t=>{let n=1;for(;n<r.length-1&&r[n]<t;)n++;let i=(t-r[n-1])/(r[n]-r[n-1]||1);return{x:e[n-1].x+(e[n].x-e[n-1].x)*i,z:e[n-1].z+(e[n].z-e[n-1].z)*i}},l=[c(o)];for(let t=1;t<e.length-1;t++)r[t]>o&&r[t]<s&&l.push(e[t]);return l.push(c(s)),l}var Ee={orbit:{update(e,t,n){let r=t.stats,i=e.player,a=Math.max(1,Math.round(r.count||1)),o=r.radius||3;t.t+=n*(r.speed||2.5),t.positions=t.positions||[],t.positions.length=a;for(let n=0;n<a;n++){let s=t.t+n/a*Math.PI*2,c=i.x+Math.cos(s)*o,l=i.z+Math.sin(s)*o;t.positions[n]={x:c,z:l},e.grid.query(c,l,(r.size||.7)+2,n=>{if(Math.hypot(n.x-c,n.z-l)>(r.size||.7)+n.r)return;let a=t.hitT.get(n.id)||-9;e.time-a<(r.hit_interval||.5)||(t.hitT.set(n.id,e.time),e.damageEnemy(n,r.damage,{skill:t.id,kx:(n.x-i.x)*.8,kz:(n.z-i.z)*.8}))})}t.hitT.size>400&&t.hitT.clear()}},aura:{update(e,t,n){let r=t.stats,i=e.player,a=r.radius||3;t.radius=a,t.cd-=n,r.slow&&e.grid.query(i.x,i.z,a+2,e=>{Math.hypot(e.x-i.x,e.z-i.z)<a+e.r&&(e.slow=Math.max(e.slow,r.slow),e.slowT=.2)}),t.cd<=0&&(t.cd=r.hit_interval||.6,e.damageArea(i.x,i.z,a,r.damage,{skill:t.id,knock:1.5,noCrit:!0}))}},homing:{update(e,t,n){let r=t.stats,i=e.player;if(t.cd-=n,t.cd>0)return;t.cd=Math.max(.15,r.cooldown||1.2);let a=Math.max(1,Math.round(r.count||1));for(let n=0;n<a;n++){let n=e.nearestEnemy(i.x,i.z,r.range||24);if(!n)return;let a=e.rng.range(0,Math.PI*2),o=r.speed||15;e.spawnProjectile({skill:t.id,x:i.x,z:i.z,y:2.2,vx:Math.cos(a)*o,vz:Math.sin(a)*o,damage:r.damage,size:.4,homing:6,target:n,life:3})}}},storm:{update(e,t,n){let r=t.stats,i=e.player;if(t.cd-=n,t.cd>0)return;t.cd=Math.max(.2,r.cooldown||1.5);let a=e.enemies.active.filter(e=>Math.hypot(e.x-i.x,e.z-i.z)<(r.range||14));for(let n=0;n<Math.round(r.count||1)&&a.length;n++){let n=a.splice(Math.floor(e.rng.next()*a.length),1)[0];e.damageArea(n.x,n.z,r.radius||1.8,r.damage,{skill:t.id,knock:2}),e.bus.emit(`fx:lightning`,{points:[{x:n.x,z:n.z}],small:!0})}}},nova:{update(e,t,n){let r=t.stats,i=e.player;if(t.cd-=n,t.cd>0)return;t.cd=Math.max(.5,r.cooldown||5);let a=r.radius||6;e.grid.query(i.x,i.z,a+2,e=>{Math.hypot(e.x-i.x,e.z-i.z)<a+e.r&&(e.slow=Math.max(e.slow,r.slow||.4),e.slowT=r.slow_time||2)}),e.damageArea(i.x,i.z,a,r.damage,{skill:t.id,knock:6}),e.bus.emit(`fx:nova`,{x:i.x,z:i.z,r:a})}},boomerang:{update(e,t,n){let r=t.stats,i=e.player;if(t.cd-=n,t.cd>0)return;t.cd=Math.max(.4,r.cooldown||2.2);let a=Math.max(1,Math.round(r.count||1)),o=e.autoTarget(r.range||14),s=o?Math.atan2(o.x-i.x,o.z-i.z):Math.atan2(-Math.sin(i.yaw),-Math.cos(i.yaw));for(let n=0;n<a;n++){let o=s+(n-(a-1)/2)*.5;e.spawnProjectile({skill:t.id,x:i.x,z:i.z,y:1.1,vx:Math.sin(o)*16,vz:Math.cos(o)*16,damage:r.damage,size:.8,pierce:999,life:3,maxDist:(r.range||14)*2,boomerang:!0,turnAt:r.range||14,knock:4})}}},guard:{update(e,t,n){let r=t.stats,i=e.player;i.shield||(t.cd-=n,t.cd>0||(t.cd=r.cooldown||10,i.shield={damage:r.burst_damage||26,radius:r.burst_radius||4,knock:r.knockback||8,skill:t.id},e.bus.emit(`player:shield`,{on:!0})))}}};function De(e,t){let n=e.player;e.enemies.forEach(r=>{if(r.anim+=t,r.flash=Math.max(0,r.flash-t),r.age=(r.age||0)+t,r.markT>0&&(r.markT-=t),r.poisonT>0){if(r.poisonT-=t,r.poisonAcc+=t,r.poisonAcc>=.5&&(r.poisonAcc-=.5,e.damageEnemy(r,r.poisonDps*r.poisonStacks*.5,{skill:`poison`,noCrit:!0}),!r.alive||r.dying))return;r.poisonT<=0&&(r.poisonStacks=0)}if(r.x+=r.kx*t,r.z+=r.kz*t,r.kx*=Math.max(0,1-t*8),r.kz*=Math.max(0,1-t*8),r.def.despawn_after&&r.age>r.def.despawn_after){r.drops?.chest&&e.dropGem(r.x,r.z,0,`chest`,{source:`elite`,quality:r.drops.quality||`bronze`}),e.bus.emit(`enemy:vanish`,{id:r.id,type:r.type,x:r.x,y:r.y,z:r.z,escaped:!0}),e.enemies.release(r);return}if(r.frozen>0){r.frozen-=t;return}r.slowT>0?r.slowT-=t:r.slow=0;let i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a)||.001,s=i/o,c=a/o,l=r.speed*(1-r.slow),u=s,d=c,f=(F[r.def.behavior]||F.chase)(e,r,t,o,s,c);if(!r.alive)return;f&&(u=f.mx,d=f.mz,l=f.sp*(1-r.slow));let p=0,m=0;if(e.grid.query(r.x,r.z,r.r+1.5,e=>{if(e===r)return;let t=r.x-e.x,n=r.z-e.z,i=Math.hypot(t,n),a=r.r+e.r;if(i<a&&i>1e-4){let e=(a-i)/a;p+=t/i*e,m+=n/i*e}}),r.x+=(u*l+p*3)*t,r.z+=(d*l+m*3)*t,r.boss||r.elite||r.r>=1.2){let e=r.x-n.x,t=r.z-n.z,i=Math.hypot(e,t)||.001,a=r.r+I+.6;i<a&&(r.x=n.x+e/i*a,r.z=n.z+t/i*a)}let h=Math.hypot(r.x,r.z),g=e.arena-.5;h>g&&(r.x*=g/h,r.z*=g/h),r.dmg>0&&o<r.r+.5+(r.boss||r.elite||r.r>=1.2?.75:.15)&&e.hurtPlayer(r.state===`dash`?r.def.dash_damage??r.dmg:r.dmg,{x:r.x,z:r.z})})}var F={chase(){return null},ranged(e,t,n,r,i,a){let o=t.def.range??12;if(t.shotT-=n,t.state===`aim`){if(t.timer-=n,t.timer<=0){t.state=`walk`;let n=t.def.shot_speed??10;e.spawnProjectile({owner:`enemy`,x:t.x,z:t.z,y:1.2,vx:i*n,vz:a*n,damage:Math.round((t.def.shot_damage??t.dmg)*(e.stage.damageMul??1)),size:.45,life:4,skill:`enemy_shot`}),e.bus.emit(`enemy:shoot`,{id:t.id,x:t.x,z:t.z})}return{mx:0,mz:0,sp:0}}return t.shotT<=0&&r<o+4&&(t.shotT=t.def.shot_cooldown??2.5,t.state=`aim`,t.timer=t.def.telegraph??.5,e.bus.emit(`enemy:windup`,{id:t.id,x:t.x,z:t.z,kind:`shot`})),r<o*.7?{mx:-i,mz:-a,sp:t.speed*.6}:r<o?{mx:-a,mz:i,sp:t.speed*.4}:null},charger(e,t,n,r,i,a){return t.timer-=n,t.state===`walk`?(r<(t.def.charge_range??10)&&t.timer<=0&&(t.state=`windup`,t.timer=t.def.windup??.7,t.dirX=i,t.dirZ=a,e.bus.emit(`enemy:windup`,{id:t.id,x:t.x,z:t.z,kind:`dash`})),null):t.state===`windup`?(t.timer<=0&&(t.state=`dash`,t.timer=.9),{mx:0,mz:0,sp:0}):t.state===`dash`?(t.timer<=0&&(t.state=`walk`,t.timer=t.def.charge_cooldown??2.5),{mx:t.dirX,mz:t.dirZ,sp:t.def.charge_speed??12}):null},suicide(e,t,n,r){if(t.state===`fuse`){if(t.timer-=n,t.timer<=0){let n=t.def.blast_radius??2.5,r=e.player;return Math.hypot(r.x-t.x,r.z-t.z)<n+.5&&e.hurtPlayer(t.def.blast_damage??15,{x:t.x,z:t.z}),e.bus.emit(`fx:explode`,{x:t.x,y:.8,z:t.z,r:n,skill:`enemy_blast`}),e.bus.emit(`enemy:vanish`,{id:t.id,type:t.type,x:t.x,y:t.y,z:t.z,exploded:!0}),e.enemies.release(t),null}return{mx:0,mz:0,sp:0}}return r<(t.def.blast_radius??2.5)*.7&&(t.state=`fuse`,t.timer=Math.max(.8,t.def.fuse??.8),e.bus.emit(`enemy:windup`,{id:t.id,x:t.x,z:t.z,kind:`fuse`})),null},wander(e,t,n){if(t.timer-=n,t.timer<=0){t.timer=e.rng.range(1.2,2.5);let n=e.rng.range(0,Math.PI*2);t.dirX=Math.cos(n),t.dirZ=Math.sin(n)}return{mx:t.dirX,mz:t.dirZ,sp:t.speed,noContact:!0}},flee(e,t,n,r,i,a){return{mx:-i*.9+-a*.4,mz:-a*.9+i*.4,sp:t.speed}},boss(e,t,n,r,i,a){let o=t.def,s=o.phases||[{until_hp:0,skills:Object.keys(o.skills||{})}],c=t.hp/t.maxHp,l=s.findIndex(e=>c>=(e.until_hp??0));if(l<0&&(l=s.length-1),l!==t.phase){t.phase=l,e.bus.emit(`boss:phase`,{id:t.id,phase:l});for(let n of s[l].skills||[]){let r=o.skills?.[n];r?.once&&!t.usedOnce[n]&&(t.usedOnce[n]=!0,Oe(e,t,n,r,i,a))}}let u=s[l],d=o.phase_overrides?.[l];if(d?.summon&&(t.summonAcc+=n,t.summonAcc>=(d.summon.interval||8))){t.summonAcc=0;let n=d.summon.count||6;for(let r=0;r<n;r++){let i=r/n*Math.PI*2+e.rng.next();e.spawnEnemy(d.summon.enemy,{x:t.x+Math.cos(i)*(t.r+2.5),z:t.z+Math.sin(i)*(t.r+2.5),hpMul:e.stage.hpMul??1})}e.bus.emit(`boss:summon`,{id:t.id,enemy:d.summon.enemy,count:n})}!t.enraged&&c<(o.enrage_hp??.3)&&(t.enraged=!0,t.dmg*=1.4,t.speed*=1.3,e.bus.emit(`boss:enrage`,{id:t.id,reason:`hp`})),o.fatigue&&!t.fatigued&&t.age>(o.fatigue.start??60)&&(t.fatigued=!0,e.bus.emit(`boss:fatigue`,{id:t.id,text:o.fatigue.show_ui}));let f=o.fatigue;if(f?.bleed_pct_per_sec&&t.age>(f.bleed_start??40)&&!t.dying&&e.victoryAt==null&&(t.bleedAcc=(t.bleedAcc||0)+t.maxHp*f.bleed_pct_per_sec*n,t.bleedAcc>=t.maxHp*f.bleed_pct_per_sec*.5)){let n=Math.round(t.bleedAcc);if(t.bleedAcc=0,t.hp-=n,e.stats.damage+=n,e.bus.emit(`enemy:hit`,{id:t.id,x:t.x,y:t.y,z:t.z,amount:n,crit:!1,skill:`bleed`,elite:!0}),!t.halfDone&&t.hp>0&&t.hp<=t.maxHp*.5&&(t.halfDone=!0,e.bus.emit(`boss:half`,{id:t.id,enemy:t.type})),t.hp<=0)return e.killEnemy(t,{skill:`bleed`}),{mx:0,mz:0,sp:0}}if(o.enrage_after&&!t.enraged&&t.age>o.enrage_after&&(t.enraged=!0,t.dmg*=1.5,t.speed*=1.35,e.bus.emit(`boss:enrage`,{id:t.id})),t.state===`dash`)return t.timer-=n,t.timer<=0&&(t.state=`walk`),{mx:t.dirX,mz:t.dirZ,sp:t.dashSpeed||16};if(t.state===`windup`)return t.timer-=n,t.timer<=0&&(t.state=`dash`,t.timer=.8),{mx:0,mz:0,sp:0};for(let r of u.skills||[]){let s=o.skills?.[r];if(s&&!s.once&&(t.skillT[r]=(t.skillT[r]??(s.cooldown||6)*.5)-n,t.skillT[r]<=0)){t.skillT[r]=(s.cooldown||6)*(t.enraged?.6:1),Oe(e,t,r,s,i,a);break}}return!o.skills&&o.shot_cooldown&&(t.shotT-=n,t.shotT<=0&&(t.shotT=o.shot_cooldown,Oe(e,t,`ring`,{count:12,speed:o.shot_speed??9,damage:t.dmg*.5},i,a))),{mx:i,mz:a,sp:t.speed*(u.speed_mul??1)}}};function Oe(e,t,n,r,i,a){let o=e.player,s=n.toLowerCase(),c=r.telegraph??1;if(s.includes(`summon`)||s.startsWith(`split`)||r.spawn&&r.count){let n=r.count||6;for(let i=0;i<n;i++){let a=i/n*Math.PI*2;e.spawnEnemy(r.spawn||`slime`,{x:t.x+Math.cos(a)*(t.r+2),z:t.z+Math.sin(a)*(t.r+2),force:!0})}}else if(s.includes(`slam`)){let n=t.x,i=t.z;if(s.includes(`jump`)){let e=t.x-o.x,r=t.z-o.z,a=Math.hypot(e,r)||1,s=Math.max(3.5,t.r+I+1.5);n=o.x+e/a*s,i=o.z+r/a*s}e.spawnZone({kind:`hazard`,x:n,z:i,r:r.radius??5,delay:c,damage:r.damage??20,life:c+.05,moveBoss:s.includes(`jump`)?t:null})}else if(s.includes(`rain`))for(let t=0;t<(r.count||6);t++)e.spawnZone({kind:`hazard`,x:o.x+e.rng.range(-7,7),z:o.z+e.rng.range(-7,7),r:r.radius??2.5,delay:c+t*.08,damage:r.damage??10,life:c+t*.08+.05});else if(s.includes(`line`)||s.includes(`wave`)&&r.speed==null){let o=r.length??20;for(let s=1;s<=6;s++)e.spawnZone({kind:`hazard`,x:t.x+i*o*s/6,z:t.z+a*o*s/6,r:(r.width??2)*.8,delay:c,damage:r.damage??20,life:c+.05,group:t.id+n})}else if(s.includes(`ring`)||s.includes(`orbs`)){let n=r.count||12,i=r.speed??8,a=e.rng.next();for(let o=0;o<n;o++){let s=(o+a)/n*Math.PI*2;e.spawnProjectile({owner:`enemy`,x:t.x,z:t.z,y:1.5,vx:Math.cos(s)*i,vz:Math.sin(s)*i,damage:r.damage??10,size:.6,life:6,skill:`boss_shot`})}}else if(s.includes(`wave`)){let n=r.speed??12;for(let o of[-.25,0,.25]){let s=Math.cos(o),c=Math.sin(o);e.spawnProjectile({owner:`enemy`,x:t.x,z:t.z,y:1.2,vx:(i*s-a*c)*n,vz:(i*c+a*s)*n,damage:r.damage??15,size:.9,life:4,skill:`boss_shot`})}}else if(s.includes(`charge`)||s.includes(`dive`))t.state=`windup`,t.timer=r.windup??1,t.dirX=i,t.dirZ=a,t.dashSpeed=r.dash_speed??16,e.bus.emit(`enemy:windup`,{id:t.id,x:t.x,z:t.z,kind:`dash`});else return;e.bus.emit(`boss:attack`,{id:t.id,kind:n,telegraph:c})}var I=.5,L=Math.PI*2,ke={bell_tower(e,t,n){let r=t.params||{},i=t.fallback||{};e.spawnZone({kind:`defend`,x:n.x,z:n.z,r:r.radius??5.5,life:r.time_limit??45,need:r.defend_time??15,prog:0,rate:r.spawn_rate??5,enemy:i.enemy||`slime`,hpMul:i.hpMul??1,drops:r.drops||i.drops_last||{chest:1,quality:`gold`},name:t.name}),n.defend=r.defend_time??15},wisp_lanterns(e,t,n){let r=t.params||{},i=Math.max(1,Math.min(5,r.lanterns??3)),a=e.player,o={left:i,drops:r.drops||{chest:1,quality:`gold`},name:t.name},s=a.yaw+e.rng.range(-.5,.5);for(let n=0;n<i;n++){let c=s+(n-(i-1)/2)*.9,l=e.rng.range(10,15),u=a.x-Math.sin(c)*l,d=a.z-Math.cos(c)*l,f=Math.hypot(u,d),p=e.arena-4;f>p&&(u*=p/f,d*=p/f),e.spawnZone({kind:`defend`,x:u,z:d,r:2.4,life:r.time_limit??20,need:2.5,prog:0,rate:0,enemy:`slime`,hpMul:1,drops:null,name:t.name,lanternGroup:o})}n.defend=2.5},void_eclipse(e,t,n){let r=t.params||{};e.spawnZone({kind:`surge_timer`,x:0,z:0,r:0,life:r.duration??15,mul:r.enemy_mul??2,xp:r.xp_mul??2,drops:r.drops,name:t.name,enemy:t.fallback?.enemy||`void_mite`})},slime_rain(e,t){let n=t.params||{},r=t.fallback||{},i=e.player,a=Math.min(n.count??20,40);for(let t=0;t<a;t++){let o=e.rng.range(0,Math.PI*2),s=e.rng.range(4,16),c=(n.telegraph??1)+t/a*(n.duration??8);e.spawnZone({kind:`hazard`,x:i.x+Math.cos(o)*s,z:i.z+Math.sin(o)*s,r:1.6,delay:c,damage:6,life:c+.05,spawn:r.enemy||`slime`,spawnHp:r.hpMul??1})}},burning_houses(e,t){let n=t.params||{},r=e.player;for(let t=0;t<(n.zones??3);t++){let t=e.rng.range(0,Math.PI*2),i=e.rng.range(7,15);e.spawnZone({kind:`fire`,x:r.x+Math.cos(t)*i,z:r.z+Math.sin(t)*i,r:n.radius??4,life:n.duration??15,tick:1,dps:n.dps??4,enemyDps:(n.dps??4)*6})}}};function Ae(e,t,n=1){if(!e?.length)return n;if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r||1)}return e[e.length-1][1]}var je=class{constructor({data:e,classId:t=`mage`,stageId:n=`p_1`,metaMods:r=[],seed:i,bus:a}={}){if(this.data=e,this.cfg=e.config,this.bus=a||new N,this.rng=ie(i),this.classDef=e.classes.get(t),!this.classDef)throw Error(`職業 ${t} 不存在`);if(this.stage=e.stages.get(n),!this.stage)throw Error(`關卡 ${n} 不存在`);this.classId=t,this.stageId=n,this.metaMods=r,this.duration=this.stage.duration??this.cfg.run_duration??240,this.arena=this.cfg.arena_radius??46,this.maxEnemies=this.cfg.max_enemies??150,this.time=0,this.state=`playing`,this.pauseReason=null,this.nextId=1,this.lastCastT=-99,this.queued=null,this.lastRewardT=0,this.autoCastT={},this.enemies=new re(this.maxEnemies+40,()=>({})),this.projectiles=new re(400,()=>({hit:new Set})),this.gems=new re(400,()=>({})),this.zones=new re(64,()=>({hitT:new Map})),this.grid=new le(this.arena+14,4,256);let o=se(0,r,`extra_choices`);this.cards=new fe(e,t,this.rng,Math.round(o)),this.director=new ue(this,this.stage),this.skills=new Map;for(let e of this.classDef.skills)this.skills.set(e.id,{def:e,cd:0,stats:{}});this.weapons=new Map;let s=this.cfg.player||{};this.player={x:0,z:0,yaw:0,shield:null,holyShield:0,shieldBurst:0,hp:1,maxHp:1,invuln:0,level:1,xp:0,xpNext:pe(e.progression.xp_curve,1),energy:0,kills:0,gold:0,chestGold:0,revivesUsed:0,dmgTaken:0,stats:{},base:{...s,...this.classDef.base}},this.pendingLevels=0,this.choice=null,this.timers=[],this.rerolls=(this.cfg.rerolls_per_run??1)+Math.round(se(0,r,`reroll`)),this.loot=[],this.result=null,this.stats={casts:0,damage:0,lastActionT:0,maxGap:0,levelTimes:[],peakEnemies:0},this.recomputeStats(),this.player.hp=this.player.maxHp}get mods(){return this._mods}recomputeStats(){this._mods=[...this.metaMods,...this.cards.mods()];let e=this.player,t=e.maxHp,n=[`max_hp`,`move_speed`,`turn_speed`,`pickup_radius`,`crit_chance`,`crit_damage`,`regen`,`armor`,`xp_gain`,`gold_gain`,`revive`,`invuln`,`low_hp_damage`,`heal_on_kill`,`kill_heal`,`heal_power`,`boss_damage`],r={crit_damage:1.5,...e.base,pickup_radius:(e.base.pickup_radius??this.cfg.pickup_radius??2.5)*(e.base.pickup_radius_mul??1),xp_gain:e.base.xp_gain??1,gold_gain:1};for(let t of n)e.stats[t]=se(r[t]??0,this._mods,t);e.maxHp=Math.round(e.stats.max_hp||100),t>1&&e.maxHp>t&&(e.hp+=e.maxHp-t),e.hp=Math.min(e.hp,e.maxHp);for(let[e,t]of this.skills)t.stats=ce(t.def.stats,this._mods,e);for(let e of this.cards.autoWeapons()){let t=this.weapons.get(e.id);t||(t={id:e.id,card:e,cd:.5,t:0,hitT:new Map},this.weapons.set(e.id,t)),t.stats=ce(e.weapon.stats,this._mods,e.id)}this.bus.emit(`player:stats`,{stats:e.stats})}skillStats(e){return this.skills.get(e)?.stats}update(e,t={forward:0,strafe:0,turn:0}){if(this.state!==`playing`)return;if(this.time+=e,this.victoryAt!=null&&this.time>=this.victoryAt){this.end(!0);return}let n=this.player;n.yaw-=(t.turn||0)*(n.stats.turn_speed||2.4)*e;let r=n.stats.move_speed||6,i=t.forward||0,a=t.strafe||0,o=Math.min(1,Math.hypot(i,a))/(Math.hypot(i,a)||1),s=-Math.sin(n.yaw),c=-Math.cos(n.yaw),l=Math.cos(n.yaw),u=-Math.sin(n.yaw);n.x+=(s*i+l*a)*o*r*e,n.z+=(c*i+u*a)*o*r*e;let d=Math.hypot(n.x,n.z);d>this.arena-1&&(n.x*=(this.arena-1)/d,n.z*=(this.arena-1)/d),this.pushOutObstacles(n),n.invuln=Math.max(0,n.invuln-e),n.parryT>0&&(n.parryT-=e),n.stats.regen&&this.healPlayer(n.stats.regen*e,{src:`regen`,quiet:!0}),this.victoryAt??this.director.update(e,this.time);for(let t of this.skills.values())t.cd=Math.max(0,t.cd-e);if(this.queued){let e=this.queued;this.time>e.until?this.queued=null:this.canCast(e.id)===!0&&(this.queued=null,this.cast(e.id,e.o))}for(let[t,n]of this.skills){let r=n.stats.auto_cast_interval;if(r&&(this.autoCastT[t]=(this.autoCastT[t]??r)-e,this.autoCastT[t]<=0)){this.autoCastT[t]=r;let e=this.autoTarget(30);e&&ve[t]?.cast(this,n.stats,{target:{x:e.x,z:e.z,enemy:e}})}}let f=this.cfg.no_downtime_rules;if(f?.boss_reward_max_gap&&this.victoryAt==null&&this.time-this.lastRewardT>f.boss_reward_max_gap&&this.enemies.active.find(e=>e.boss&&!e.dying)){this.lastRewardT=this.time;let e=n.x-Math.sin(n.yaw)*4,t=n.z-Math.cos(n.yaw)*4;this.dropGem(e+.6,t,this.cfg.heal_drop_amount??20,`heal`),this.dropGem(e-.6,t,this.data.progression.gem_values?.medium??5,`xp`),this.bus.emit(`reward:guarantee`,{boss:!0})}if(f?.max_seconds_without_reward&&this.time-this.lastRewardT>f.max_seconds_without_reward&&this.state===`playing`){this.lastRewardT=this.time;let e=this.data.progression.gem_values?.large??25;this.dropGem(n.x-Math.sin(n.yaw)*6,n.z-Math.cos(n.yaw)*6,e,`xp`),this.bus.emit(`reward:fallback`,{})}if(this.cfg.soft_time_limit&&this.time>this.cfg.soft_time_limit)for(let e of this.enemies.active)e.boss&&!e.enraged&&(e.enraged=!0,e.dmg*=2,e.speed*=1.5,this.bus.emit(`boss:enrage`,{id:e.id}));if(this.grid.rebuild(this.enemies.active),De(this,e),this.grid.rebuild(this.enemies.active),this.updateProjectiles(e),this.updateZones(e),this.timers.length){let e=this.timers.filter(e=>e.at<=this.time);if(e.length){this.timers=this.timers.filter(e=>e.at>this.time);for(let t of e)t.fn()}}for(let t of this.weapons.values())Ee[t.card.weapon.behavior]?.update(this,t,e);this.updateGems(e),this.stats.peakEnemies=Math.max(this.stats.peakEnemies,this.enemies.count);let p=this.time-this.stats.lastActionT;if(p>this.stats.maxGap&&(this.stats.maxGap=p),!this.director.hasBoss&&this.time>=this.duration&&this.end(!0),this.pityGap&&this.state===`playing`&&!this.levelOrbOut&&!this.levelQueued&&!this.pendingLevels&&!this.chestQueue?.length&&this.time-Math.max(this.lastLevelUpAt??0,this.lastPickT??0)>this.pityGap+1.5&&!this.bossAlive()&&(this.levelOrbOut=!0,this.pityGap=null,this.dropGem(this.player.x+1.5,this.player.z+1.5,0,`level`,{magnet:!0}),this.bus.emit(`reward:guarantee`,{}),this.stats.pityTimer=(this.stats.pityTimer||0)+1),this.tryLevelUp(),this.levelQueued&&this.state===`playing`&&this.tryLevelUp(),this.flushPending&&this.state===`playing`&&!this.pendingLevels&&this.pickReady()&&(this.flushPending=!1,this.flushChests()),this.pendingLevels>0&&!this.choice&&this.state===`playing`&&!(this.introHold>this.time)&&this.victoryAt==null&&this.pickReady()&&this.openChoice(),this.burstAt!=null&&this.time>=this.burstAt&&!this.choice&&this.state===`playing`&&this.victoryAt==null&&!(this.introHold>this.time)&&(this.burstAt=null,this.pendingLevels++,this.bus.emit(`reward:burst`,{}),this.openChoice()),this.chestQueue?.length&&this.state===`playing`&&this.victoryAt==null&&!this.pendingLevels&&this.pickReady(!0)){if(f?.reward_pacing){let e=this.chestQueue.shift();e.length>1?this.openChests(e):this.openChest(e[0])}else{let e=f?.chest_queue_merge,t=this.chestQueue.splice(0).flat();e&&t.length>=e?this.openChests(t):(this.openChest(t.shift()),this.chestQueue.push(...t.map(e=>[e])))}}}spawnEnemy(e,{hpMul:t=1,xpMul:n=1,pattern:r=`front_arc`,angle:i,dist:a,x:o,z:s,force:c=!1}={}){let l=this.data.enemies.get(e);if(!l||!c&&this.enemies.count>=this.maxEnemies)return null;let u=this.enemies.acquire();if(!u)return null;let d=this.player,f=this.rng;if(o==null){i??=r===`front_arc`&&f.chance(this.cfg.spawn_front_ratio??.7)?d.yaw+f.range(-1.05,1.05):f.range(0,L);let[e,t]=this.cfg.spawn_distance||[20,30];a??=f.range(e,t),o=d.x-Math.sin(i)*a,s=d.z-Math.cos(i)*a;let n=Math.hypot(o,s),c=this.arena-2;n>c&&(o*=c/n,s*=c/n)}let p=Math.round(l.hp*t*(1+this.time*(this.cfg.hp_time_scale??0)));return Object.assign(u,{id:this.nextId++,type:e,def:l,x:o,z:s,y:l.fly?typeof l.fly==`number`?l.fly:1.8:0,vx:0,vz:0,kx:0,kz:0,hp:p,maxHp:p,r:l.r??l.radius??.6,speed:l.speed??2.5,dmg:Math.round((l.damage??5)*(this.stage.damageMul??1)),phase:0,skillT:{},usedOnce:{},enraged:!1,drops:l.drops,fuseT:0,xpMul:n,prDone:0,frozen:0,fatigued:!1,halfDone:!1,capSec:-1,capUsed:0,poisonT:0,poisonStacks:0,poisonAcc:0,markT:0,markAmp:0,poisonSpread:!1,markSpread:!1,slow:0,slowT:0,flash:0,state:`walk`,timer:f.range(0,1),shotT:f.range(.5,l.shot_cooldown||2),summonT:6,dirX:0,dirZ:0,age:0,frozenAmp:0,dashSpeed:0,anim:f.range(0,10),dying:0,elite:!!l.elite,boss:!!l.boss,group:null,summonAcc:0}),this.bus.emit(`enemy:spawn`,{id:u.id,type:e,x:o,z:s,elite:u.elite,boss:u.boss}),u}damageEnemy(e,t,n={}){if(!e.alive||e.dying)return 0;let r=this.player,i=!1;if((n.alwaysCrit||!n.noCrit&&this.rng.chance(r.stats.crit_chance||0))&&(i=!0,t*=r.stats.crit_damage||1.5),r.stats.low_hp_damage&&r.hp<r.maxHp*.4&&(t*=1+r.stats.low_hp_damage),e.frozen>0&&e.frozenAmp&&(t*=1+e.frozenAmp),e.boss&&r.stats.boss_damage&&(t*=1+r.stats.boss_damage),e.boss&&n.skill){let e=this.skills.get(n.skill)?.stats.boss_damage_mul;e!=null&&(t*=e)}this.overflowDmg&&n.owner!==`enemy`&&(t*=1+this.overflowDmg),e.markT>0&&(t*=1+e.markAmp),n.status&&this.applyStatus(e,n.status);let a=e.def.fatigue,o=a&&e.boss&&e.age>(a.start??60)?Math.min(a.max_bonus??2,(e.age-(a.start??60))*(a.damage_taken_per_sec??.04)):0;t*=1+o,t=Math.max(1,Math.round(t));let s=e.def.max_hp_loss_per_sec;if(s&&!n.ignoreCap){let n=Math.floor(this.time);e.capSec!==n&&(e.capSec=n,e.capUsed=0);let r=Math.max(0,e.maxHp*s*(e.def.max_hp_loss_scales_with_fatigue?1+(e.def.max_hp_loss_fatigue_mult??1)*o:1)-e.capUsed);if(r<1)return e.flash=.12,0;t=Math.min(t,Math.round(r)),e.capUsed+=t}if(e.hp-=t,e.flash=.12,this.stats.damage+=t,n.kx||n.kz){let t=1-(e.def.knockback_resist||0);e.kx+=n.kx*t,e.kz+=n.kz*t}this.bus.emit(`enemy:hit`,{id:e.id,x:e.x,y:e.y,z:e.z,amount:t,crit:i,skill:n.skill,elite:e.elite||e.boss});let c=e.def.phase_rewards;if(c&&e.prDone<c.length&&e.hp>0)for(;e.prDone<c.length&&e.hp/e.maxHp<=c[e.prDone].at_hp;){let t=c[e.prDone++],n=this.player,r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i)||1;if(t.reward===`chest`&&(this.dropGem(e.x+r/a*3,e.z+i/a*3,0,`chest`,{source:`phase`,quality:t.quality||`silver`}),this.bus.emit(`reward:phase`,{reward:t.reward,at:t.at_hp})),t.reward===`boss_chest_bonus`){let n=this.cards.chestUpgrades(t.upgrades||2);this.recomputeStats();for(let n=0;n<(t.gold||0);n++)this.dropGem(e.x+r/a*2+this.rng.range(-1.5,1.5),e.z+i/a*2+this.rng.range(-1.5,1.5),1,`gold`,{magnet:!0});this.lastRewardT=this.time,this.bus.emit(`reward:phase`,{reward:t.reward,at:t.at_hp,upgrades:n,n:t.upgrades||2})}if(t.reward===`heal`){let n=this.dropGem(e.x+r/a*2.5,e.z+i/a*2.5,t.amount||50,`heal`);n&&(n.big=!0),this.lastRewardT=this.time,this.bus.emit(`reward:phase`,{reward:t.reward,at:t.at_hp})}t.reward===`level_orb`&&(this.dropGem(e.x+r/a*2.5,e.z+i/a*2.5,0,`level`,{magnet:!0}),this.bus.emit(`reward:phase`,{reward:t.reward,at:t.at_hp}),this.armBurst(`boss_phase`))}return e.boss&&!e.halfDone&&e.hp>0&&e.hp<=e.maxHp*.5&&(e.halfDone=!0,this.bus.emit(`boss:half`,{id:e.id,enemy:e.type})),e.hp<=0&&this.killEnemy(e,n),t}applyStatus(e,t){t.poison&&(e.poisonStacks=Math.min(t.stacks||3,(e.poisonStacks||0)+1),e.poisonT=3,e.poisonDps=t.poison,e.poisonSpread=t.spread),t.mark&&(e.markT=4,e.markAmp=t.mark,e.markSpread=t.markSpread)}healPlayer(e,t={}){let n=this.player;if(!(e>0)||this.state===`ended`)return 0;e*=n.stats.heal_power||1;let r=n.maxHp-n.hp,i=Math.min(r,e);n.hp+=i;let a=this.skills.get(`holy`)?.stats.overheal_shield_cap;if(a&&e>i){let t=n.maxHp*a,r=n.holyShield||0;n.holyShield=Math.min(t,r+e-i),n.shieldBurst=this.skills.get(`holy`).stats.shield_burst||0,(n.holyShield-r>=1||r<1&&n.holyShield>=1)&&this.bus.emit(`player:holyshield`,{value:n.holyShield})}return this.stats.healed=(this.stats.healed||0)+i,!t.quiet&&i>=1&&this.bus.emit(`player:heal`,{value:Math.round(i),src:t.src}),i}killHeal(e){let t=this.cfg.kill_heal_cap_per_sec??5,n=Math.floor(this.time);this._khSec!==n&&(this._khSec=n,this._khUsed=0);let r=Math.min(e,t-this._khUsed);r<=0||(this._khUsed+=r,this.healPlayer(r,{src:`kill`,quiet:!0}))}rollHealDrop(e){let t=this.cfg,n=t.heal_drops||{},r=this.player,i=t.heal_drop_amount??25;if(e.boss)return;let a=e.x+.4,o=e.z-.4;if(n.elite_heal&&(e.elite||e.def.archetype===`treasure`)){let e=this.dropGem(a,o,n.elite_heal,`heal`);e&&(e.big=!0);return}let s=n.low_hp_pity;if(s&&!this.pityOut&&r.hp<r.maxHp*s.hp_below&&this.time-(this.lastHealPickupT??0)>s.seconds){let e=this.dropGem(a,o,i,`heal`);e&&(e.pity=!0,this.pityOut=!0)}else(n.tank_heal_chance&&e.def.archetype===`tank`&&this.rng.chance(n.tank_heal_chance)||t.heal_drop_chance&&this.rng.chance(t.heal_drop_chance))&&this.dropGem(a,o,i,`heal`)}killEnemy(e,t={}){let n=this.player;n.kills++;{let e=this.cfg.ult_energy_per_sec_cap,t=Math.floor(this.time);this._eSec!==t&&(this._eSec=t,this._eGot=0);let r=1;if(this._bossEMul==null){this._bossEMul=1;for(let e of this.skills.values())e.def.stats?.boss_hit_energy_mul&&(this._bossEMul=e.def.stats.boss_hit_energy_mul)}this._bossEMul!==1&&this.enemies.active.some(e=>e.boss&&!e.def.guardian&&e.hp>0)&&(r=this._bossEMul),(!e||this._eGot<e)&&(this._eGot++,n.energy=Math.min(this.energyMax(),n.energy+r))}this.stats.lastActionT=this.time;let r=(e.def.xp??1)*(e.xpMul??1),i=this.cfg;this.stats.xpDropped=(this.stats.xpDropped||0)+r,this.dropGem(e.x,e.z,r);let a=i.no_downtime_rules||{},o=a.levelup_pity_jitter;this.pityGap==null&&a.max_seconds_without_levelup&&(this.pityGap=a.max_seconds_without_levelup+(o?this.rng.range(o[0],o[1]):0));let s=this.pityGap;if(s&&!e.boss&&this.time-Math.max(this.lastLevelUpAt??0,this.lastPickT??0)>s&&!this.levelOrbOut&&!this.levelQueued&&!this.pendingLevels&&!this.chestQueue?.length&&this.state===`playing`&&(this.levelOrbOut=!0,this.pityGap=null,this.dropGem(e.x,e.z+.6,0,`level`,{magnet:!0}),this.bus.emit(`reward:guarantee`,{})),(e.drops?.chest||e.elite&&!e.drops)&&!e.boss&&this.dropGem(e.x+.8,e.z,0,`chest`,{source:e.def.guardian?`guardian`:`elite`,quality:e.drops?.quality||(e.def.guardian?`boss`:`bronze`)}),e.group){let t=this.groups?.get(e.group);t&&--t.left<=0&&(this.groups.delete(e.group),t.drops?.chest&&(this.dropGem(e.x,e.z,0,`chest`,{source:`event`,quality:t.drops.quality||`gold`}),this.bus.emit(`event:cleared`,{name:t.name,quality:t.drops.quality})))}let c=0;e.drops?.gold&&(c=Math.round(this.rng.range(e.drops.gold[0],e.drops.gold[1])),this.player.chestGold+=c),i.gold_drop_chance&&this.rng.chance(i.gold_drop_chance)&&this.dropGem(e.x-.5,e.z+.3,1,`gold`),this.rollHealDrop(e);let l=(n.stats.kill_heal||0)+(n.stats.heal_on_kill||0)+(t.killHeal||0);l>0&&this.killHeal(l),this.squadKilled(e.id),e.boss||(e.def.archetype===`treasure`?this.armBurst(`treasure_imp`):e.elite&&this.armBurst(`elite`)),this.bus.emit(`enemy:die`,{id:e.id,type:e.type,x:e.x,y:e.y,z:e.z,elite:e.elite,boss:e.boss,skill:t.skill,name:e.def.name}),this.enemies.release(e),(e.poisonT>0&&e.poisonSpread||e.markT>0&&e.markSpread)&&this.grid.query(e.x,e.z,3.5,t=>{t===e||!t.alive||Math.hypot(t.x-e.x,t.z-e.z)>3||(e.poisonT>0&&e.poisonSpread&&this.applyStatus(t,{poison:e.poisonDps,stacks:e.poisonStacks,spread:!0}),e.markT>0&&e.markSpread&&this.applyStatus(t,{mark:e.markAmp,markSpread:!0}))});let u=e.def.on_death;if(u?.spawn)for(let t=0;t<(u.count||2);t++)this.spawnEnemy(u.spawn,{x:e.x+this.rng.range(-1,1),z:e.z+this.rng.range(-1,1),force:!0});if(e.boss){if(this.state===`levelup`&&(this.choice=null,this.pendingLevels=0,this.state=`playing`,this.bus.emit(`choice:made`,{id:null})),this.pendingLevels=0,this.chestQueue?.length){let[e,t]=this.cfg.chest_gold||[10,20];this.stats.chestsToGold=this.chestQueue.flat().length,c+=this.chestQueue.flat().length*Math.round((e+t)/2)*2,this.chestQueue.length=0}this.bus.emit(`boss:defeated`,{name:e.def.name,x:e.x,z:e.z}),(e.drops?.chest||this.cfg.boss_chest)&&this.openChest({source:`boss`,quality:e.drops?.quality||this.cfg.boss_chest||`boss`,extraGold:c}),this.clearField(0),this.player.invuln=99,this.victoryAt=this.time+2.5;for(let e of[...this.zones.active])e.kind===`hazard`&&!e.fired&&(e.fired=!0,e.life=e.t)}}clearField(e=20){let t=this.player,n=this.enemies.active.filter(e=>!e.boss&&!e.elite).sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));for(let t of n.slice(e))this.squads?.forEach(e=>e.delete(t.id)),this.bus.emit(`enemy:vanish`,{id:t.id,type:t.type,x:t.x,y:t.y,z:t.z}),this.enemies.release(t)}setObstacles(e){this.obstacles=(e||[]).map(e=>({x:e.x,z:e.z,r:e.r}))}pushOutObstacles(e){for(let t of this.obstacles||[]){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=t.r+I+.35;if(i<a){let o=i>.001?a/i:0;e.x=t.x+(i>.001?n*o:a),e.z=t.z+(i>.001?r*o:0)}}}look(e){this.state===`playing`&&(this.player.yaw-=e)}damageArea(e,t,n,r,i={}){let a=0,o=[];this.grid.query(e,t,n+3,r=>{let i=Math.hypot(r.x-e,r.z-t);i<n+r.r&&o.push([r,i])});for(let[n,s]of o){let o=i.knock??6,c=s>.01?1/s:0;this.damageEnemy(n,r,{...i,kx:(n.x-e)*c*o,kz:(n.z-t)*c*o}),a++}return a}nearestEnemy(e,t,n=999,r){let i=null,a=n;for(let n of this.enemies.active){if(n.dying||r&&!r(n))continue;let o=Math.hypot(n.x-e,n.z-t);o<a&&(a=o,i=n)}return i}autoTarget(e=28){let t=this.player,n=-Math.sin(t.yaw),r=-Math.cos(t.yaw),i=null,a=e;for(let e of this.enemies.active){let o=e.x-t.x,s=e.z-t.z,c=Math.hypot(o,s);c>a||c<.01||(o*n+s*r)/c<Math.cos(.62)||(a=c,i=e)}return i||this.nearestEnemy(t.x,t.z,14)}hurtPlayer(e,t={}){let n=this.player;if(!(n.invuln>0||this.state!==`playing`)){if(n.parryT>0)n.parryT=0,n.invuln=.5,this.damageArea(n.x,n.z,4.5,n.parryDmg||20,{skill:`parry`,knock:14}),this.bus.emit(`player:parry`,{on:!1,blocked:!0,x:n.x,z:n.z});else if(n.shield){let e=n.shield;n.shield=null,n.invuln=.4,this.damageArea(n.x,n.z,e.radius,e.damage,{skill:e.skill,knock:e.knock*2,noCrit:!0}),this.bus.emit(`player:shield`,{on:!1,x:n.x,z:n.z,r:e.radius})}else{if(e*=Ae(this.cfg.early_game?.enemy_damage_mul,this.time,1),e=Math.max(1,Math.round(e-(n.stats.armor||0))),n.holyShield>0){let t=Math.min(n.holyShield,e);if(n.holyShield-=t,e-=t,n.holyShield<=0?(n.holyShield=0,n.shieldBurst&&(this.damageArea(n.x,n.z,4.5,n.shieldBurst,{skill:`holy`,knock:12,noCrit:!0}),this.bus.emit(`fx:nova`,{x:n.x,z:n.z,r:4.5,color:0xfff3b0})),this.bus.emit(`player:holyshield`,{value:0,broke:!0})):this.bus.emit(`player:holyshield`,{value:n.holyShield}),e<=0){n.invuln=.2;return}}n.hp-=e,n.dmgTaken+=e,n.invuln=n.stats.invuln||this.cfg.player?.invuln||.45,this.bus.emit(`player:hurt`,{amount:e,hp:n.hp,fromX:t.x,fromZ:t.z}),n.hp<=0&&((n.stats.revive||0)>n.revivesUsed?(n.revivesUsed++,n.hp=Math.round(n.maxHp*.5),n.invuln=2,this.damageArea(n.x,n.z,9,60,{knock:18,noCrit:!0,skill:`revive`}),this.bus.emit(`player:revive`,{})):(n.hp=0,this.end(!1)))}}}canCast(e,t){if(this.state!==`playing`)return`state`;let n=this.skills.get(e);if(!n||!ve[e])return`invalid`;if(n.cd>0)return`cooldown`;let r=n.stats;if(r.energy&&this.player.energy<r.energy)return`energy`;let i=Math.max(this.cfg.global_cast_lock??0,t===`keyboard`&&this.classId===`mage`?this.cfg.keyboard_cast_lock??0:0);return!r.energy&&this.time-this.lastCastT<i?`lock`:!0}cast(e,t={}){let n=this.canCast(e,t.source);if(n!==!0){let r=this.skills.get(e);if(n===`invalid`)return this.bus.emit(`skill:invalid`,{skill:e}),!1;if(n===`state`)return!1;let i=n===`cooldown`?r.cd:n===`lock`?Math.max(this.cfg.global_cast_lock??0,this.cfg.keyboard_cast_lock??0)-(this.time-this.lastCastT):0;return(n===`cooldown`||n===`lock`)&&i<=.2?(this.queued={id:e,o:t,until:this.time+.25},!1):(this.bus.emit(`skill:notready`,{skill:e,reason:n,remaining:i,energy:this.player.energy,need:r?.stats.energy}),!1)}let r=this.skills.get(e),i=r.stats;t.source===`gesture`&&this.cfg.gesture_damage_bonus&&(i={...i,damage:i.damage*(1+this.cfg.gesture_damage_bonus),damage_full:i.damage_full&&i.damage_full*(1+this.cfg.gesture_damage_bonus)});let a=t.target;if(t.enemyId){let e=this.enemies.active.find(e=>e.id===t.enemyId);e&&(a={x:e.x,z:e.z,enemy:e})}if(!a){let e=this.autoTarget(),t=this.player;a=e?{x:e.x,z:e.z,enemy:e}:{x:t.x-Math.sin(t.yaw)*16,z:t.z-Math.cos(t.yaw)*16}}ve[e].cast(this,i,{...t,target:a});let o=i.free_cast_chance&&this.rng.chance(i.free_cast_chance);return r.cd=o?.05:Math.max(.05,i.cooldown??.5),i.energy?this.player.energy=0:this.lastCastT=this.time,this.stats.casts++,this.stats.lastActionT=this.time,this.bus.emit(`skill:cast`,{skill:e,target:a,power:t.power,path:t.path,source:t.source,free:o}),!0}later(e,t){this.timers.push({at:this.time+e,fn:t})}energyMax(){for(let e of this.skills.values())if(e.stats.energy)return e.stats.energy;return this.cfg.meteor_energy??10}cooldowns(){let e={};for(let[t,n]of this.skills)e[t]={cd:n.cd,max:n.stats.cooldown||0};return e}spawnProjectile(e){let t=this.projectiles.acquire();return t?(t.hit.clear(),Object.assign(t,{id:this.nextId++,y:1.2,vy:0,gravity:0,pierce:0,radius:0,size:.4,life:3,homing:0,target:null,maxDist:999,traveled:0,owner:`player`,explodeOnEnd:!1,pierceExplode:!1,onExplode:null,full:!1,knock:void 0,alwaysCrit:!1,returning:!1,back:0,status:null,big:!1,lastHits:0},e),this.bus.emit(`proj:spawn`,t),t):null}updateProjectiles(e){let t=this.player;this.projectiles.forEach(n=>{if(n.life-=e,n.homing&&n.target&&(n.target.alive||(n.target=this.nearestEnemy(n.x,n.z,20)),n.target)){let t=n.target.x-n.x,r=n.target.z-n.z,i=Math.hypot(t,r)||1,a=Math.hypot(n.vx,n.vz);n.vx+=(t/i*a-n.vx)*Math.min(1,n.homing*e),n.vz+=(r/i*a-n.vz)*Math.min(1,n.homing*e)}if(n.boomerang&&!n.returning&&n.traveled>=n.turnAt&&(n.returning=!0,n.hit.clear()),n.returning){let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r)||1,a=Math.hypot(n.vx,n.vz);n.vx=e/i*a,n.vz=r/i*a,i<1&&(n.life=0)}n.vy-=n.gravity*e;let r=n.vx*e,i=n.vz*e;n.x+=r,n.z+=i,n.y+=n.vy*e,n.traveled+=Math.hypot(r,i);let a=n.life<=0||n.traveled>=n.maxDist||Math.hypot(n.x,n.z)>this.arena+10||n.y<0;n.owner===`enemy`?Math.hypot(n.x-t.x,n.z-t.z)<n.size+.5&&(this.hurtPlayer(n.damage,{x:n.x,z:n.z}),a=!0):a||this.grid.query(n.x,n.z,n.size+3,e=>{if(n.hit.has(e.id)||e.dying||Math.abs((e.y||0)+.8-n.y)>2.6+n.size||Math.hypot(e.x-n.x,e.z-n.z)>n.size+e.r)return!1;if(n.hit.add(e.id),n.radius>0&&!n.pierceExplode)return a=!0,!0;let t=Math.hypot(n.vx,n.vz)||1;return this.damageEnemy(e,n.damage,{skill:n.skill,alwaysCrit:n.alwaysCrit,status:n.status,kx:n.vx/t*(n.knock??4),kz:n.vz/t*(n.knock??4)}),n.pierce--<=0&&(a=!0,!0)}),a&&(n.owner===`player`&&n.radius>0&&(n.hit.size||n.explodeOnEnd||n.y<.2)&&this.explode(n),this.bus.emit(`proj:end`,n),this.projectiles.release(n))})}explode(e){e.lastHits=this.damageArea(e.x,e.z,e.radius,e.damage,{skill:e.skill,knock:e.knock??7,alwaysCrit:e.alwaysCrit,status:e.status}),this.bus.emit(`fx:explode`,{x:e.x,y:Math.max(.5,e.y),z:e.z,r:e.radius,skill:e.skill}),e.onExplode&&e.onExplode(this,e)}spawnZone(e){let t=this.zones.acquire();return t?(t.hitT.clear(),Object.assign(t,{id:this.nextId++,t:0,life:5,tick:.5,fired:!1,moveBoss:null,acc:0,delay:0,spawn:null,spawnHp:1,dps:0,enemyDps:0,done:!1,inside:!1,prog:0,lanternGroup:null},e),this.bus.emit(`zone:spawn`,t),t):null}updateZones(e){this.zones.forEach(t=>{t.t+=e,Me[t.kind]?.(this,t,e),t.t>=t.life&&(this.bus.emit(`zone:end`,t),this.zones.release(t))})}spawnEvent(e,t){let n=this.player,r=n.x-Math.sin(n.yaw)*12,i=n.z-Math.cos(n.yaw)*12,a={kind:e,x:r,z:i,name:t.name,desc:t.desc};if(e===`altar`){this.spawnZone({kind:`altar`,x:r,z:i,r:2.2,life:t.duration??40}),this.bus.emit(`event:spawn`,a);return}let o=ke[e];if(o){o(this,t,a),this.bus.emit(`event:spawn`,a);return}let s=t.fallback,c=s?.drops_last||t.params?.drops,l=null;if(c?.chest&&(l=`g${this.nextId++}`,(this.groups||=new Map).set(l,{left:0,drops:c,name:t.name})),s?.enemy)for(let e=0;e<(s.count??10);e++){let e=this.spawnEnemy(s.enemy,{hpMul:(s.hpMul??1)*(this.stage.hpMul??1),pattern:s.pattern||`ring`,force:!0});e&&l&&(e.group=l,this.groups.get(l).left++)}l&&!this.groups.get(l).left&&this.groups.delete(l),this.bus.emit(`event:spawn`,{...a,fallback:!0})}dropGem(e,t,n,r=`xp`,i={}){let a=this.cfg.gem_merge_over??300;if(r===`xp`&&this.gems.count>=a){let r=null,i=1e9;for(let n of this.gems.active)if(n.kind===`xp`){let a=Math.hypot(n.x-e,n.z-t);a<i&&(i=a,r=n)}if(r)return r.value+=n,r}r===`chest`&&i.source!==`pre_boss`&&i.source!==`boss`&&i.source!==`phase`&&(this.chestsDropped=(this.chestsDropped||0)+1,this.chestsDropped>(this.cfg.max_chests_per_run??5)&&(r=`gold`,n=15,i={}));let o=this.gems.acquire();return o?(Object.assign(o,{id:this.nextId++,x:e,z:t,value:n,kind:r,magnet:!1,t:0,source:null,quality:null},i),r===`chest`&&this.chestBoost>0&&o.source!==`boss`&&(this.chestBoost--,this.boostChest(o)),this.bus.emit(`gem:spawn`,o),o):null}updateGems(e){let t=this.player,n=(t.stats.pickup_radius||2.5)*Ae(this.cfg.early_game?.pickup_radius_mul,this.time,1),r=this.cfg.gem_magnet_speed??16,i=this.cfg.heal_drops?.heal_pickup_despawn;this.gems.forEach(a=>{if(a.t+=e,i&&a.kind===`heal`&&!a.magnet&&a.t>i){a.pity&&(this.pityOut=!1),this.gems.release(a);return}let o=t.x-a.x,s=t.z-a.z,c=Math.hypot(o,s);if(c<n||a.magnet){a.magnet=!0;let t=(r+a.t*4)*e/(c||1);a.x+=o*Math.min(1,t),a.z+=s*Math.min(1,t)}c<.7&&(this.pickup(a),this.gems.release(a))})}pickup(e){let t=this.player;if(this.stats.lastActionT=this.time,e.kind===`chest`){if(this.lastRewardT=this.time,this.stats.chestsOpened=(this.stats.chestsOpened||0)+1,this.sharedPick()&&(!this.pickReady()||this.pendingLevels>0||this.state!==`playing`)){this.queueChest({quality:e.quality,source:e.source}),this.bus.emit(`chest:queued`,{quality:e.quality,wait:Math.max(0,this.pickGap()-(this.time-(this.lastPickT??-99)))});return}return this.openChest(e)}if(e.kind===`gold`){let n=Math.round(e.value*(t.stats.gold_gain||1));t.chestGold+=n,this.bus.emit(`gold:pickup`,{value:n})}else if(e.kind===`level`)t.xp=Math.max(t.xp,t.xpNext),this.orbLevel=!0,this.sharedPick()||(this.lastLevelT=-99),this.tryLevelUp();else if(e.kind===`heal`){this.lastHealPickupT=this.time,this.lastRewardT=this.time,this.pityOut=!1;let t=this.healPlayer(e.value,{src:`pickup`,quiet:!0});this.bus.emit(`heal:pickup`,{value:Math.round(t),big:e.big})}else t.xp+=e.value*(t.stats.xp_gain||1),this.bus.emit(`gem:pickup`,{id:e.id,value:e.value}),this.tryLevelUp()}tryLevelUp(){let e=this.player,t=this.pickGap();for(;e.xp>=e.xpNext;){if(t&&this.time-(this.lastLevelT??-99)<t||this.sharedPick()&&!this.pickReady(this.levelQueued)){let n=this.cfg.no_downtime_rules||{};if(n.levelup_queue_max===0&&n.overflow_reward&&!this.orbLevel){e.xp-=e.xpNext,this.overflowReward(n.overflow_reward);continue}if(t&&this.time-(this.lastLevelT??-99)<t)return;this.levelQueued=!0;return}if(this.orbLevel=!1,this.levelQueued=!1,e.xp-=e.xpNext,e.level++,this.pendingLevels++,this.lastLevelT=this.time,this.lastLevelUpAt=this.time,this.levelOrbOut=!1,e.xpNext=pe(this.data.progression.xp_curve,e.level),this.stats.levelTimes.push(this.time),this.lastRewardT=this.time,this.bus.emit(`player:levelup`,{level:e.level}),this.cfg.levelup_heal_pct&&this.healPlayer(e.maxHp*this.cfg.levelup_heal_pct,{src:`levelup`}),this.cfg.gem_magnet_level_up)for(let e of this.gems.active)e.kind===`xp`&&(e.magnet=!0)}}overflowReward(e){let t=this.player;if(this.overflowDmg=(this.overflowDmg||0)+(e.damage_mul||0),e.gold&&(t.chestGold+=e.gold),e.heal&&this.healPlayer(e.heal,{src:`overflow`,quiet:!0}),this.stats.overflows=(this.stats.overflows||0)+1,e.streak_upgrade_chest&&(this.ovStreak=(this.ovStreak||0)+1,this.ovStreak>=e.streak_upgrade_chest)){this.ovStreak=0;let e=this.chestQueue?.[this.chestQueue.length-1];e?.length?this.boostChest(e[e.length-1]):this.chestBoost=(this.chestBoost||0)+1}this.lastRewardT=this.time,this.bus.emit(`reward:overflow`,{toast:e.toast,total:this.overflowDmg,gold:e.gold||0})}boostChest(e){let t={bronze:`silver`,silver:`gold`}[e.quality];t?e.quality=t:e.extraUpgrades=(e.extraUpgrades||0)+1,this.bus.emit(`chest:upgraded`,{quality:e.quality,reason:`overflow`})}openChests(e){let t=e.map(e=>this.openChest(e,!1)),n={bronze:1,silver:2,gold:3,boss:4},r={...t.reduce((e,t)=>(n[t.quality]||0)>(n[e.quality]||0)?t:e,t[0]),merged:t.length,upgrades:t.flatMap(e=>e.upgrades),gold:t.reduce((e,t)=>e+t.gold,0),evolution:t.find(e=>e.evolution)?.evolution||null,item:t.find(e=>e.item)?.item||null};return this.bus.emit(`chest:open`,r),r}openChest(e={},t=!0){e?.source!==`boss`&&this.markPick();let n=this.cards.availableEvolution(),[r,i]=this.cfg.chest_gold||[10,20],a=Math.round(this.rng.range(r,i));this.player.chestGold+=a;let o=[],s=e?.quality&&this.cfg.chest_qualities?.[e.quality];if(this._lastQGold=0,s?.gold){let e=Math.round(this.rng.range(s.gold[0],s.gold[1]));this.player.chestGold+=e,this._lastQGold=e}if(n&&this.cards.evolve(n.id),e?.source!==`boss`&&(!n||s?.evolution_guaranteed)){let t=s?.upgrades==null?null:s.upgrades+(e?.extraUpgrades||0);if(t==null){let e=this.cfg.chest_choices||{1:1},n=this.rng.next();t=1;for(let[r,i]of Object.entries(e))if(n-=i,n<=0){t=Number(r);break}}o=this.cards.chestUpgrades(t)}this.recomputeStats();let c=s?.equipment_chance??this.data.progression.chest_equipment_drop?.[e?.source||`elite`]??(e?.source===`pre_boss`?0:.35),l=this.rng.chance(c)?this.rollItem():null;l&&this.loot.push(l);let u=a+(this._lastQGold||0)+(e?.extraGold||0);this._lastQGold=0;let d={evolution:n?{id:n.id,name:n.name,icon:n.icon,desc:n.desc}:null,upgrades:o,item:l,gold:u,quality:e?.quality||null,qualityName:s?.name||null,source:e?.source};return t&&this.bus.emit(`chest:open`,d),d}rollItem(){let e=this.data.equipment,t=this.stage.chapter??0,n=[...e.items.values()].filter(e=>(!e.class||e.class===this.classId)&&(e.min_chapter??0)<=Math.max(1,t));if(!n.length)return null;let r=n[Math.floor(this.rng.next()*n.length)],i=e.rarities||[],a=i.reduce((e,t)=>e+(t.weight??1),0),o=this.rng.next()*a,s=i[0]||{id:`common`,base_mult:1,affixes:0};for(let e of i)if(o-=e.weight??1,o<=0){s=e;break}let c=r.mods.map(e=>({...e,value:+(e.value*(s.base_mult??1)).toFixed(3)})),l=[...e.affixes||[]],u=[];for(let e=0;e<(s.affixes||0)&&l.length;e++){let e=l.splice(Math.floor(this.rng.next()*l.length),1)[0],[t,n]=e.range||[e.mod.value,e.mod.value];c.push({...e.mod,value:+(t+this.rng.next()*(n-t)).toFixed(3)}),u.push(e.name)}return{id:r.id,name:`${u.length?u.join(``)+`的`:``}${r.name}`,slot:r.slot,class:r.class,rarity:s.id,mods:c}}sharedPick(){return!!this.cfg.no_downtime_rules?.pick_screen_shared_interval||!!this.cfg.pick_screen_shared_interval}pickGap(){return this.curGap??this.cfg.no_downtime_rules?.levelup_min_interval??0}armBurst(e){let t=this.cfg.no_downtime_rules?.burst_rewards;!t||!(t.sources||[]).includes(e)||(t.picks||1)<2||(this.burstArm={left:(this.burstArm?.left||0)+t.picks-1,until:this.time+45,gap:t.gap??3})}trackSquad(e){(this.squads||=[]).push(new Set(e))}squadKilled(e){if(this.squads?.length)for(let t=this.squads.length-1;t>=0;t--){let n=this.squads[t];if(!n.delete(e)||n.size)continue;this.squads.splice(t,1);let r=this.cfg.no_downtime_rules?.burst_rewards,i=r?.squad_clear_per_stage??1;!r||!(r.sources||[]).includes(`squad_clear`)||(this.squadClears||0)>=i||(this.squadClears=(this.squadClears||0)+1,this.burstAt??=this.time+.8,this.bus.emit(`reward:squadclear`,{}))}}markPick(){let e=this.cfg.no_downtime_rules||{},t=e.levelup_min_interval_jitter||0;this.burstArm&&this.burstAt==null&&(this.time>this.burstArm.until?this.burstArm=null:this.burstArm.left>0&&(this.burstArm.left--,this.burstAt=this.time+this.burstArm.gap,this.burstArm.left||(this.burstArm=null))),this.lastGapUsed=this.pickGap(),this.lastPickT=this.time,this.curGap=(e.levelup_min_interval??0)+(t?this.rng.range(-t,t):0)}bossAlive(){return this.enemies.active.some(e=>e.boss&&!e.dying)}pickReady(e=!1){if(!this.sharedPick())return!0;let t=this.cfg.no_downtime_rules?.reward_pacing?.pace_interval,n=e&&t&&!(this.cfg.no_downtime_rules?.reward_pacing?.boss_fight_bypass_pace&&this.bossAlive());return this.time-(this.lastPickT??-99)>=(n?Math.max(t,this.pickGap()):this.pickGap())}queueChest(e){let t=this.chestQueue||=[],n=this.cfg.no_downtime_rules?.reward_pacing?.chest_queue_max;if(n&&t.length>=n){let n=t[t.length-1];if(this.cfg.no_downtime_rules?.reward_pacing?.chest_overflow===`upgrade_quality`){let e=n[n.length-1],t={bronze:`silver`,silver:`gold`}[e.quality];t?e.quality=t:e.extraUpgrades=(e.extraUpgrades||0)+1,this.bus.emit(`chest:upgraded`,{quality:e.quality})}else n.push(e)}else t.push([e])}flushChests(){if(!this.chestQueue?.length||this.victoryAt!=null)return;let e=this.chestQueue.splice(0).flat();e.length>1?this.openChests(e):this.openChest(e[0])}openChoice(){this.markPick(),this.choice={options:this.cards.roll(),level:this.player.level-this.pendingLevels+1},this.state=`levelup`,this.bus.emit(`choice:open`,this.choice)}reroll(){return this.state!==`levelup`||!this.choice||this.rerolls<=0?!1:(this.rerolls--,this.choice={...this.choice,options:this.cards.roll(this.choice.level),rerolled:!0},this.bus.emit(`choice:open`,this.choice),!0)}choose(e){if(this.state!==`levelup`||!this.choice)return!1;let t=this.choice.options[e-1];return t?(t.id===`_heal`?this.player.hp=Math.min(this.player.maxHp,this.player.hp+this.player.maxHp*.3):t.id===`_gold`?this.player.chestGold+=25:this.cards.add(t.id,t.steps||1),this.recomputeStats(),this.pendingLevels--,this.choice=null,this.state=`playing`,this.stats.lastActionT=this.time,this.bus.emit(`choice:made`,{id:t.id,level:this.cards.owned.get(t.id)||1}),this.pendingLevels>0&&!this.sharedPick()&&this.openChoice(),!0):!1}dodge(e={}){let t=this.player;if(this.state!==`playing`||(t.dodgeCd||0)>this.time)return!1;t.dodgeCd=this.time+(this.cfg.dodge_cooldown??1.6);let n=e.forward||0,r=e.strafe||0;!n&&!r&&(n=-1);let i=t.x,a=t.z,o=Math.hypot(n,r),s=this.cfg.dodge_distance??4.5,c=-Math.sin(t.yaw),l=-Math.cos(t.yaw),u=Math.cos(t.yaw),d=-Math.sin(t.yaw);t.x+=(c*n+u*r)/o*s,t.z+=(l*n+d*r)/o*s;let f=Math.hypot(t.x,t.z);return f>this.arena-1&&(t.x*=(this.arena-1)/f,t.z*=(this.arena-1)/f),this.pushOutObstacles(t),t.invuln=Math.max(t.invuln,.35),this.bus.emit(`player:dodge`,{fromX:i,fromZ:a,x:t.x,z:t.z}),!0}pause(e=`user`){this.state===`playing`&&(this.state=`paused`,this.pauseReason=e,this.bus.emit(`game:pause`,{reason:e}))}resume(){this.state===`paused`&&(this.state=`playing`,this.pauseReason=null,this.bus.emit(`game:resume`,{}))}end(e){if(this.state===`ended`)return;this.state=`ended`;let t=this.player,n=this.data.progression.run_rewards||{},r=this.time/60,i=this.stage.rewards||{},a=(e,t)=>typeof e==`number`?e:t,o=Math.round(t.chestGold+(e?i.clear_gold??a(n.gold_victory,0):0)+t.kills*a(n.gold_per_kill,0)+r*a(n.gold_per_minute,0)),s=Math.round(t.kills*a(n.account_xp_per_kill,.15)+this.time*a(n.account_xp_per_second,.2)+(e?i.account_xp_clear??a(n.account_xp_victory,60):0));this.result={victory:e,stage:this.stageId,classId:this.classId,firstClearGold:e?i.first_clear_gold??0:0,nextStage:this.stage.next,bossTime:Number.isFinite(this.director.bossTime)?this.director.bossTime:null,time:this.time,kills:t.kills,level:t.level,gold:o,accountXp:s,loot:[...this.loot],cards:this.cards.summary().map(e=>({id:e.id,level:e.level})),evolved:[...this.cards.evolved],damage:this.stats.damage,casts:this.stats.casts,maxGap:this.stats.maxGap,levelTimes:this.stats.levelTimes,peakEnemies:this.stats.peakEnemies},this.bus.emit(`run:end`,this.result)}snapshot(){let e=this.player;return{time:this.time,duration:this.duration,state:this.state,hp:e.hp,maxHp:e.maxHp,shield:e.holyShield||0,level:e.level,xp:e.xp,xpNext:e.xpNext,energy:e.energy,energyMax:this.energyMax(),kills:e.kills,enemies:this.enemies.count,cooldowns:this.cooldowns(),boss:this.enemies.active.find(e=>e.boss)||null}}},Me={rift_linger(e,t,n){let r=t.points;if(t.pull)for(let i=1;i<r.length;i++){let a=r[i-1],o=r[i],s=(a.x+o.x)/2,c=(a.z+o.z)/2,l=Math.hypot(o.x-a.x,o.z-a.z);e.grid.query(s,c,l/2+5,e=>{if(e.boss)return;let r=o.x-a.x,i=o.z-a.z,s=r*r+i*i||1,c=Math.max(0,Math.min(1,((e.x-a.x)*r+(e.z-a.z)*i)/s)),l=a.x+r*c-e.x,u=a.z+i*c-e.z,d=Math.hypot(l,u);d>.3&&d<5&&(e.x+=l/d*t.pull*n,e.z+=u/d*t.pull*n)})}t.acc=(t.acc||0)+n;let i=t.t+n>=t.life;if(t.acc<t.tick&&!i)return;t.acc=0;let a=new Set;for(let n=1;n<r.length;n++){let o=r[n-1],s=r[n],c=(o.x+s.x)/2,l=(o.z+s.z)/2,u=Math.hypot(s.x-o.x,s.z-o.z);e.grid.query(c,l,u/2+t.hw+2,n=>{if(a.has(n.id)||n.dying)return;let r=s.x-o.x,c=s.z-o.z,l=r*r+c*c||1,u=Math.max(0,Math.min(1,((n.x-o.x)*r+(n.z-o.z)*c)/l));Math.hypot(n.x-(o.x+r*u),n.z-(o.z+c*u))>t.hw+n.r+.3||(a.add(n.id),t.slow&&(n.slow=Math.max(n.slow,t.slow),n.slowT=.6),e.damageEnemy(n,i&&t.collapse?t.collapse:t.damage,{skill:t.skill,noCrit:!i}))})}i&&t.collapse&&e.bus.emit(`fx:rift`,{points:r,hits:a.size,collapse:!0})},sanctum(e,t,n){let r=e.player;t.follow&&(t.x=r.x,t.z=r.z),t.acc=(t.acc||0)+n,t.acc<t.tick||(t.acc-=t.tick,e.grid.query(t.x,t.z,t.r+2,n=>{n.dying||Math.hypot(n.x-t.x,n.z-t.z)>t.r+n.r||(t.slow&&(n.slow=Math.max(n.slow,t.slow),n.slowT=t.tick+.1),t.damage&&e.damageEnemy(n,t.damage,{skill:t.skill||`holy`,noCrit:!0}))}),t.heal&&Math.hypot(r.x-t.x,r.z-t.z)<t.r+.5&&e.healPlayer(t.heal,{src:`zone`,quiet:!0}))},mine(e,t,n){if(t.fired)return;let r=t.chainHit;if(r||e.grid.query(t.x,t.z,t.r+2,e=>{!r&&!e.dying&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+e.r&&(r=!0)}),r&&(t.fired=!0,t.life=t.t,e.damageArea(t.x,t.z,t.blast,t.damage,{skill:t.skill,knock:8,status:t.status}),e.bus.emit(`fx:explode`,{x:t.x,y:.4,z:t.z,r:t.blast,skill:`booger`}),t.chain))for(let n of e.zones.active)n!==t&&n.kind===`mine`&&!n.fired&&Math.hypot(n.x-t.x,n.z-t.z)<t.blast+2.5&&(n.chainHit=!0)},rain(e,t,n){t.acc=(t.acc||0)+n,t.acc>=t.tick&&(t.acc-=t.tick,e.damageArea(t.x,t.z,t.r,t.damage,{skill:t.skill,knock:0,noCrit:!0}))},pool(e,t,n){t.acc=(t.acc||0)+n,t.acc<t.tick||(t.acc-=t.tick,e.grid.query(t.x,t.z,t.r+2,n=>{!n.dying&&Math.hypot(n.x-t.x,n.z-t.z)<t.r+n.r&&t.status&&e.applyStatus(n,t.status)}))},aura(e,t,n){t.x=e.player.x,t.z=e.player.z},burn(e,t,n){t.acc=(t.acc||0)+n,t.acc>=t.tick&&(t.acc-=t.tick,e.damageArea(t.x,t.z,t.r,t.damage,{skill:t.skill,knock:0,noCrit:!0}))},icewall(e,t,n){let r=Math.cos(t.angle),i=Math.sin(t.angle);e.grid.query(t.x,t.z,t.w/2+2,e=>{let n=e.x-t.x,a=e.z-t.z,o=n*r+a*i,s=-n*i+a*r;if(Math.abs(o)<t.w/2+e.r&&Math.abs(s)<.6+e.r){let t=(.6+e.r-Math.abs(s))*Math.sign(s||1);e.x+=-i*t,e.z+=r*t,e.slow=Math.max(e.slow,.6),e.slowT=.3}})},defend(e,t,n){let r=e.player,i=Math.hypot(r.x-t.x,r.z-t.z)<t.r+I;if(!t.done){for(t.prog=Math.max(0,t.prog+(i?n:0)),t.inside=i,t.acc+=t.rate*n;t.acc>=1;){--t.acc;let n=e.rng.range(0,Math.PI*2),r=t.r+e.rng.range(10,14);e.spawnEnemy(t.enemy,{x:t.x+Math.cos(n)*r,z:t.z+Math.sin(n)*r,hpMul:t.hpMul*(e.stage.hpMul??1),xpMul:.6})}if(t.prog>=t.need){t.done=!0,t.life=t.t+.8;let n=t.lanternGroup;if(n){if(--n.left>0){e.bus.emit(`event:progress`,{name:t.name,left:n.left});return}n.drops?.chest&&e.dropGem(t.x,t.z,0,`chest`,{source:`event`,quality:n.drops.quality||`gold`}),e.bus.emit(`event:cleared`,{name:t.name,quality:n.drops?.quality});return}t.drops?.chest&&e.dropGem(t.x,t.z,0,`chest`,{source:`event`,quality:t.drops.quality||`gold`}),e.bus.emit(`event:cleared`,{name:t.name,quality:t.drops?.quality})}}},surge_timer(e,t,n){for(t.acc+=n*3*(t.mul-1);t.acc>=1;)--t.acc,e.spawnEnemy(t.enemy,{hpMul:e.stage.hpMul??1,xpMul:t.xp,pattern:`ring`});if(!t.done&&t.t>=t.life-.05){t.done=!0;let n=e.player;t.drops?.chest&&e.dropGem(n.x-Math.sin(n.yaw)*4,n.z-Math.cos(n.yaw)*4,0,`chest`,{source:`event`,quality:t.drops.quality||`gold`}),e.bus.emit(`event:cleared`,{name:t.name,quality:t.drops?.quality})}},hazard(e,t,n){if(t.fired||t.t<t.delay)return;t.fired=!0,t.moveBoss?.alive&&(t.moveBoss.x=t.x,t.moveBoss.z=t.z);let r=e.player;Math.hypot(r.x-t.x,r.z-t.z)<t.r+.5&&e.hurtPlayer(t.damage,{x:t.x,z:t.z}),e.bus.emit(`fx:explode`,{x:t.x,y:.3,z:t.z,r:t.r,skill:`boss_slam`}),t.spawn&&e.spawnEnemy(t.spawn,{x:t.x,z:t.z,hpMul:(t.spawnHp??1)*(e.stage.hpMul??1),force:!0})},fire(e,t,n){if(t.acc+=n,t.acc<t.tick)return;t.acc-=t.tick;let r=e.player;Math.hypot(r.x-t.x,r.z-t.z)<t.r+.5&&e.hurtPlayer(t.dps*t.tick,{x:t.x,z:t.z});for(let n of e.enemies.active)!n.boss&&Math.hypot(n.x-t.x,n.z-t.z)<t.r&&e.damageEnemy(n,t.enemyDps*t.tick,{skill:`fire_zone`})},altar(e,t,n){let r=e.player;if(Math.hypot(r.x-t.x,r.z-t.z)<t.r+.5){let n=e.healPlayer(r.maxHp*.35,{src:`altar`,quiet:!0});e.bus.emit(`event:altar`,{x:t.x,z:t.z,heal:Math.round(n)}),t.life=0}}};function Ne(e,t={}){let{prefer:n=[]}=t,r=0,i=0,a={},o={};return{think(s){r+=s;let c=e.player,l=[];if(e.state===`levelup`&&e.choice){let t=e.choice.options,r=t.findIndex(t=>e.cards.evoPath?.().has(t.id));return r<0&&(r=t.findIndex(e=>n.includes(e.id))),l.push({type:`choose`,index:r>=0?r+1:1,source:`bot`}),{move:{forward:0,strafe:0,turn:0},cmds:l}}let u=e.skills.get(`holy`),d=u?Math.max(2.5,(u.stats.radius||6)*.55):9,f=0,p=0;for(let t of e.enemies.active){let e=c.x-t.x,n=c.z-t.z,r=Math.hypot(e,n),i=t.boss?9:d;if(r<i){let a=(i-r)/i*(t.boss?3:1);f+=e/(r||1)*a,p+=n/(r||1)*a}}let m=null,h=22;for(let t of e.gems.active){let e=Math.hypot(t.x-c.x,t.z-c.z);e<h&&(h=e,m=t)}if(m){let e=Pe(f,p)<1.2?1.6:.7;f+=(m.x-c.x)/h*e,p+=(m.z-c.z)/h*e}let g=Math.hypot(c.x,c.z);if(g>e.arena*.6){let t=g>e.arena-8?1.2+(g-(e.arena-8))*.6:1.2;f-=c.x/g*t,p-=c.z/g*t}for(let t of e.gems.active)if(t.kind===`chest`||t.kind===`level`){let e=Math.hypot(t.x-c.x,t.z-c.z)||1;e<30&&(f+=(t.x-c.x)/e*2.2,p+=(t.z-c.z)/e*2.2)}for(let t of e.zones.active)if(t.kind===`defend`&&!t.done){let e=Math.hypot(t.x-c.x,t.z-c.z)||1,n=e>t.r*.6?3:0;f+=(t.x-c.x)/e*n,p+=(t.z-c.z)/e*n}for(let t of e.zones.active)if(t.kind===`altar`&&c.hp<c.maxHp*.7){let e=Math.hypot(t.x-c.x,t.z-c.z)||1;f+=(t.x-c.x)/e*2,p+=(t.z-c.z)/e*2}let _=e.nearestEnemy(c.x,c.z,40);if(i%2==0){let t=22;for(let n of e.enemies.active)if(n.def.behavior===`ranged`){let e=Math.hypot(n.x-c.x,n.z-c.z);e<t&&(t=e,_=n)}}if(t.bossFocus){let t=e.enemies.active.find(e=>e.boss&&!e.dying);t&&(!_||Math.hypot(_.x-c.x,_.z-c.z)>5)&&(_=t)}let v=0;if(_){let e=Math.atan2(-(_.x-c.x),-(_.z-c.z))-c.yaw;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;v=Math.max(-1,Math.min(1,-e*2))}let y=-Math.sin(c.yaw),b=-Math.cos(c.yaw),x=Math.cos(c.yaw),S=-Math.sin(c.yaw),C=Math.hypot(f,p),w=C>.05?{forward:(f*y+p*b)/C,strafe:(f*x+p*S)/C,turn:v}:{forward:0,strafe:0,turn:v},T=[...e.skills.keys()];for(let n=0;n<T.length;n++){let r=T[(i+n)%T.length],s=e.skills.get(r);if(s.cd>0||s.stats.energy&&c.energy<s.stats.energy)continue;if(!_)break;if(r===`holy`&&!e.nearestEnemy(c.x,c.z,(s.stats.radius||6)*.9))continue;let u=1;if(s.stats.charge_time){if(o[r]??(o[r]=t.partialCharge?t.partialCharge[0]+e.rng.next()*(t.partialCharge[1]-t.partialCharge[0]):1),e.time-(a[r]??-9)<s.stats.charge_time*o[r]+s.stats.cooldown)break;a[r]=e.time,u=o[r],o[r]=null}l.push({type:`cast`,skill:r,target:{x:_.x,z:_.z},enemyId:_.id,power:u,source:`bot`}),i=(i+n+1)%T.length;break}return{move:{...w,source:`bot`},cmds:l}}}}var Pe=(e,t)=>Math.hypot(e,t),Fe=1e3,Ie=1001,Le=1002,Re=1003,ze=1004,Be=1005,Ve=1006,He=1007,Ue=1008,We=1009,Ge=1010,Ke=1011,qe=1012,Je=1013,Ye=1014,Xe=1015,Ze=1016,Qe=1017,$e=1018,et=1020,tt=35902,nt=35899,rt=1021,it=1022,at=1023,ot=1026,st=1027,ct=1028,lt=1029,ut=1030,dt=1031,ft=1033,pt=33776,mt=33777,ht=33778,gt=33779,_t=35840,vt=35841,yt=35842,bt=35843,xt=36196,St=37492,Ct=37496,wt=37488,Tt=37489,Et=37490,Dt=37491,Ot=37808,kt=37809,At=37810,jt=37811,Mt=37812,Nt=37813,Pt=37814,Ft=37815,It=37816,Lt=37817,Rt=37818,zt=37819,Bt=37820,Vt=37821,Ht=36492,Ut=36494,Wt=36495,Gt=36283,Kt=36284,qt=36285,Jt=36286,Yt=2300,Xt=2301,Zt=2302,Qt=2303,$t=2400,en=2401,tn=2402,nn=3200,rn=`srgb`,an=`srgb-linear`,on=`linear`,sn=`srgb`,cn=7680,ln=35044,un=35048,dn=2e3;function fn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function pn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function mn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function hn(){let e=mn(`canvas`);return e.style.display=`block`,e}var gn={};function _n(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=vn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=vn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yn(...e){let t=e.join(` `);t in gn||(gn[t]=!0,R(...e))}function bn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var xn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wn=Math.PI/180,Tn=180/Math.PI;function En(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+`-`+Cn[t&255]+Cn[t>>8&255]+`-`+Cn[t>>16&15|64]+Cn[t>>24&255]+`-`+Cn[n&63|128]+Cn[n>>8&255]+`-`+Cn[n>>16&255]+Cn[n>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function Dn(e,t){return(e%t+t)%t}function On(e,t,n){return(1-n)*e+n*t}function kn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function An(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jn(e,t){if(t.constructor===Float32Array)return e;let n=An(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Mn(e,t){if(t.constructor===Float32Array)return e;let n=An(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pn.copy(this).projectOnVector(e),this.sub(Pn)}reflect(e){return this.sub(Pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pn=new H,Fn=new Nn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(In.makeScale(e,t)),this}rotate(e){return yn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(In.makeRotation(-e)),this}translate(e,t){return yn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(In.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},In=new U,Ln=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zn(){let e={enabled:!0,workingColorSpace:an,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bn(e.r),e.g=Bn(e.g),e.b=Bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vn(e.r),e.g=Vn(e.g),e.b=Vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?on:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[an]:{primaries:t,whitePoint:r,transfer:on,toXYZ:Ln,fromXYZ:Rn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:Ln,fromXYZ:Rn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),e}var W=zn();function Bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Hn,Un=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hn===void 0&&(Hn=mn(`canvas`)),Hn.width=e.width,Hn.height=e.height;let t=Hn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Hn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bn(t[e]/255)*255):t[e]=Bn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wn=0,Gn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wn++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kn(r[t].image)):e.push(Kn(r[t]))}else e=Kn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Un.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var qn=0,Jn=new H,Yn=class e extends Sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ie,i=Ie,a=Ve,o=Ue,s=at,c=We,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qn++}),this.uuid=En(),this.name=``,this.source=new Gn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jn).x}get height(){return this.source.getSize(Jn).y}get depth(){return this.source.getSize(Jn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fe:e.x-=Math.floor(e.x);break;case Ie:e.x=e.x<0?0:1;break;case Le:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Fe:e.y-=Math.floor(e.y);break;case Ie:e.y=e.y<0?0:1;break;case Le:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null,Yn.DEFAULT_MAPPING=300,Yn.DEFAULT_ANISOTROPY=1;var Xn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zn=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xn(0,0,e,t),this.scissorTest=!1,this.viewport=new Xn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qn=class extends Zn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$n=class extends Yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},er=class extends Yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new H,nr=new G,rr=new H(0,0,0),ir=new H(1,1,1),ar=new H,or=new H,sr=new H,cr=new G,lr=new Nn,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new H,mr=new Nn,hr=new G,gr=new H,_r=new H,vr=new H,yr=new Nn,br=new H(1,0,0),xr=new H(0,1,0),Sr=new H(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},Dr=class e extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=En(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ur,r=new Nn,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new U}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dr.DEFAULT_UP=new H(0,1,0),Dr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Or=class extends Dr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kr={type:`move`},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Or;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mr={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Pr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=Dn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pr(i,r,e+1/3),this.g=Pr(i,r,e),this.b=Pr(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=jr[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return W.workingToColorSpace(Fr.copy(this),e),Math.round(B(Fr.r*255,0,255))*65536+Math.round(B(Fr.g*255,0,255))*256+Math.round(B(Fr.b*255,0,255))}getHexString(e=rn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(Fr.copy(this),t);let n=Fr.r,r=Fr.g,i=Fr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(Fr.copy(this),t),e.r=Fr.r,e.g=Fr.g,e.b=Fr.b,e}getStyle(e=rn){W.workingToColorSpace(Fr.copy(this),e);let t=Fr.r,n=Fr.g,r=Fr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Nr);let n=On(Mr.h,Nr.h,t),r=On(Mr.s,Nr.s,t),i=On(Mr.l,Nr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fr=new K;K.NAMES=jr;var Ir=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends Dr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rr=new H,zr=new H,Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=new H,Kr=new H,qr=new H,Jr=new Xn,Yr=new Xn,Xr=new Xn,Zr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rr.subVectors(e,t),r.cross(Rr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rr.subVectors(r,t),zr.subVectors(n,t),Br.subVectors(e,t);let a=Rr.dot(Rr),o=Rr.dot(zr),s=Rr.dot(Br),c=zr.dot(zr),l=zr.dot(Br),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vr)!==null&&Vr.x>=0&&Vr.y>=0&&Vr.x+Vr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vr.x),s.addScaledVector(a,Vr.y),s.addScaledVector(o,Vr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jr.setScalar(0),Yr.setScalar(0),Xr.setScalar(0),Jr.fromBufferAttribute(e,t),Yr.fromBufferAttribute(e,n),Xr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jr,i.x),a.addScaledVector(Yr,i.y),a.addScaledVector(Xr,i.z),a}static isFrontFacing(e,t,n,r){return Rr.subVectors(n,t),zr.subVectors(e,t),Rr.cross(zr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rr.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),Rr.cross(zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hr.subVectors(r,n),Ur.subVectors(i,n),Gr.subVectors(e,n);let s=Hr.dot(Gr),c=Ur.dot(Gr);if(s<=0&&c<=0)return t.copy(n);Kr.subVectors(e,r);let l=Hr.dot(Kr),u=Ur.dot(Kr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hr,a);qr.subVectors(e,i);let f=Hr.dot(qr),p=Ur.dot(qr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ur,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ei):ei.fromBufferAttribute(r,t),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ti.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ti.copy(e.boundingBox)),ti.applyMatrix4(e.matrixWorld),this.union(ti)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ci),li.subVectors(this.max,ci),ni.subVectors(e.a,ci),ri.subVectors(e.b,ci),ii.subVectors(e.c,ci),ai.subVectors(ri,ni),oi.subVectors(ii,ri),si.subVectors(ni,ii);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-si.z,si.y,ai.z,0,-ai.x,oi.z,0,-oi.x,si.z,0,-si.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-si.y,si.x,0];return!fi(t,ni,ri,ii,li)||(t=[1,0,0,0,1,0,0,0,1],!fi(t,ni,ri,ii,li))?!1:(ui.crossVectors(ai,oi),t=[ui.x,ui.y,ui.z],fi(t,ni,ri,ii,li))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($r)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$r=[new H,new H,new H,new H,new H,new H,new H,new H],ei=new H,ti=new Qr,ni=new H,ri=new H,ii=new H,ai=new H,oi=new H,si=new H,ci=new H,li=new H,ui=new H,di=new H;function fi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){di.fromArray(e,a);let o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),s=t.dot(di),c=n.dot(di),l=r.dot(di);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pi=new H,mi=new V,hi=0,gi=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ln,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=e===void 0?void 0:An(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix3(e),this.setXY(t,mi.x,mi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?jn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Mn(e,this.array):Math.round(e*t)}},_i=class extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vi=class extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}},yi=new Qr,bi=new H,xi=new H,Si=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bi.subVectors(e,this.center);let t=bi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bi.copy(e.center).add(xi)),this.expandByPoint(bi.copy(e.center).sub(xi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=0,wi=new G,Ti=new Dr,Ei=new H,Di=new Qr,Oi=new Qr,ki=new H,Ai=class e extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=En(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fn(e)?vi:_i)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Ti.lookAt(e),Ti.updateMatrix(),this.applyMatrix4(Ti.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Di.setFromBufferAttribute(n),this.morphTargetsRelative?(ki.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ki),ki.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ki)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Oi.setFromBufferAttribute(n),this.morphTargetsRelative?(ki.addVectors(Di.min,Oi.min),Di.expandByPoint(ki),ki.addVectors(Di.max,Oi.max),Di.expandByPoint(ki)):(Di.expandByPoint(Oi.min),Di.expandByPoint(Oi.max))}Di.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ki.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ki));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ki.fromBufferAttribute(a,t),o&&(Ei.fromBufferAttribute(e,t),ki.add(Ei)),r=Math.max(r,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gi(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ji=new H,Mi=new H,Ni=new U,Pi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ji.subVectors(n,t).cross(Mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ji),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ni.getNormalMatrix(e),r=this.coplanarPoint(ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fi=0,Ii=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fi++}),this.uuid=En(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Pi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Li=new H,Ri=new H,zi=new H,Bi=new H,Vi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ri.copy(e).add(t).multiplyScalar(.5),zi.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(zi),o=Bi.dot(this.direction),s=-Bi.dot(zi),c=Bi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ri).addScaledVector(zi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),r=Li.dot(Li)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,ce=ee-te*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ui=new G,Wi=new Vi,Gi=new Si,Ki=new H,qi=new H,Ji=new H,Yi=new H,Xi=new H,Zi=new H,Qi=new H,$i=new H,J=class extends Dr{constructor(e=new Ai,t=new Hi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Zi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Xi.fromBufferAttribute(s,e),a?Zi.addScaledVector(Xi,r):Zi.addScaledVector(Xi.sub(t),r))}t.add(Zi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gi.copy(n.boundingSphere),Gi.applyMatrix4(i),Wi.copy(e.ray).recast(e.near),Gi.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Gi,Ki)===null||Wi.origin.distanceToSquared(Ki)>(e.far-e.near)**2)||(Ui.copy(i).invert(),Wi.copy(e.ray).applyMatrix4(Ui),(n.boundingBox===null||Wi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ta(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ta(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ta(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ta(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ea(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;$i.copy(s),$i.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo($i);return l<n.near||l>n.far?null:{distance:l,point:$i.clone(),object:e}}function ta(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,qi),e.getVertexPosition(c,Ji),e.getVertexPosition(l,Yi);let u=ea(e,t,n,r,qi,Ji,Yi,Qi);if(u){let e=new H;Zr.getBarycoord(Qi,qi,Ji,Yi,e),i&&(u.uv=Zr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Zr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Zr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Zr.getNormal(qi,Ji,Yi,t.normal),u.face=t,u.barycoord=e}return u}var na=class extends Yn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Re,l=Re,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ra=class extends gi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new G,aa=new G,oa=[],sa=new Qr,ca=new G,la=new J,ua=new Si,da=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ca)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),sa.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(sa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),ua.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ia),aa.multiplyMatrices(n,ia),la.matrixWorld=aa,la.raycast(e,oa);for(let e=0,n=oa.length;e<n;e++){let n=oa[e];n.instanceId=i,n.object=this,t.push(n)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(r*this.count),r,this.count,ct,Xe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fa=new Si,pa=new V(.5,.5),ma=new H,ha=class{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,i=new Pi,a=new Pi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fa)}intersectsSprite(e){return fa.center.set(0,0,0),fa.radius=.7071067811865476+pa.distanceTo(e.center),fa.applyMatrix4(e.matrixWorld),this.intersectsSphere(fa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ma.x=r.normal.x>0?e.max.x:e.min.x,ma.y=r.normal.y>0?e.max.y:e.min.y,ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ga=new G,_a=class e{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ga.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ha),n[e].setFromProjectionMatrix(ga,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ha),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},va=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ya=new G,ba=new Vi,xa=new Si,Sa=new H,Ca=class extends Dr{constructor(e=new Ai,t=new va){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),xa.radius+=i,e.ray.intersectsSphere(xa)===!1)return;ya.copy(r).invert(),ba.copy(e.ray).applyMatrix4(ya);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sa.fromBufferAttribute(l,n),wa(Sa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sa.fromBufferAttribute(l,a),wa(Sa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wa(e,t,n,r,i,a,o){let s=ba.distanceSqToPoint(e);if(s<n){let n=new H;ba.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ta=class extends Yn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Yn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Da=class extends Yn{constructor(e,t,n=Ye,r,i,a,o=Re,s=Re,c,l=ot,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends Da{constructor(e,t=Ye,n=301,r,i,a=Re,o=Re,s,c=ot){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Aa=class e extends Ai{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ja=class e extends Ai{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ma=class e extends Ai{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class e extends Ma{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class e extends Ai{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Fa=class e extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ia=class e extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},La=class e extends Pa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ra=class e extends Ai{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},za=class e extends Ai{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ba=class e extends Ai{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Va=class e extends Ai{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ha(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Wa(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Wa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ua(e){let t={};for(let n=0;n<e.length;n++){let r=Ha(e[n]);for(let e in r)t[e]=r[e]}return t}function Wa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ga(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ka(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var qa={clone:Ha,merge:Ua},Ja=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ya=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xa=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ja,this.fragmentShader=Ya,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=Ga(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Za=class extends Xa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Qa=class extends Ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function no(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ro=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},io=class extends ro{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$t,endingEnd:$t}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case en:i=e,o=2*t-n;break;case tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case en:a=e,s=2*n-t;break;case tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ao=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},oo=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},so=class extends ro{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uo(n,t,g,y,r);i[p]=co(x,o,_,b,m)}return i}};function co(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=co(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),no(e.settings)&&(n.settings={inTangents:to(e.settings.inTangents,Array),outTangents:to(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new so(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yt:t=this.InterpolantFactoryMethodDiscrete;break;case Xt:t=this.InterpolantFactoryMethodLinear;break;case Zt:t=this.InterpolantFactoryMethodSmooth;break;case Qt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yt;case this.InterpolantFactoryMethodLinear:return Xt;case this.InterpolantFactoryMethodSmooth:return Zt;case this.InterpolantFactoryMethodBezier:return Qt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;no(this.settings)&&(po(this.settings.inTangents,e),po(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;no(this.settings)&&(mo(this.settings.inTangents,e),mo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&pn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Zt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,no(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function po(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fo.prototype.ValueTypeName=``,fo.prototype.TimeBufferType=Float32Array,fo.prototype.ValueBufferType=Float32Array,fo.prototype.DefaultInterpolation=Xt;var ho=class extends fo{constructor(e,t,n){super(e,t,n)}};ho.prototype.ValueTypeName=`bool`,ho.prototype.ValueBufferType=Array,ho.prototype.DefaultInterpolation=Yt,ho.prototype.InterpolantFactoryMethodLinear=void 0,ho.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}};go.prototype.ValueTypeName=`color`;var _o=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}};_o.prototype.ValueTypeName=`number`;var vo=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Nn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yo=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName=`quaternion`,yo.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends fo{constructor(e,t,n){super(e,t,n)}};bo.prototype.ValueTypeName=`string`,bo.prototype.ValueBufferType=Array,bo.prototype.DefaultInterpolation=Yt,bo.prototype.InterpolantFactoryMethodLinear=void 0,bo.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}};xo.prototype.ValueTypeName=`vector`;var So={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Co(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Co(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Co(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},To=class{constructor(e){this.manager=e===void 0?wo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Eo=new WeakMap,Do=class extends To{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=So.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Eo.get(a);e===void 0&&(e=[],Eo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=mn(`img`);function s(){l(),t&&t(this);let n=Eo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Eo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),So.remove(`image:${e}`);let n=Eo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Eo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),So.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Oo=class extends To{constructor(e){super(e)}load(e,t,n,r){let i=new Yn,a=new Do(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ko=class extends Dr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ao=class extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jo=new G,Mo=new H,No=new H,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=We,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mo),No.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(No),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new H,Io=new Nn,Lo=new H,Ro=class extends Dr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Io,Lo),Lo.x===1&&Lo.y===1&&Lo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Io,Lo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Io,Lo),Lo.x===1&&Lo.y===1&&Lo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Io,Lo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zo=new H,Bo=new V,Vo=new V,Ho=class extends Ro{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tn*2*Math.atan(Math.tan(wn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zo.x,zo.y).multiplyScalar(-e/zo.z),zo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zo.x,zo.y).multiplyScalar(-e/zo.z)}getViewSize(e,t){return this.getViewBounds(e,Bo,Vo),t.subVectors(Vo,Bo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=class extends Po{constructor(){super(new Ho(90,1,.5,500)),this.isPointLightShadow=!0}},Wo=class extends ko{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Uo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Go=class extends Ro{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ko=class extends Po{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dr.DEFAULT_UP),this.updateMatrix(),this.target=new Dr,this.shadow=new Ko}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Jo=-90,Yo=1,Xo=class extends Dr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ho(Jo,Yo,e,t);r.layers=this.layers,this.add(r);let i=new Ho(Jo,Yo,e,t);i.layers=this.layers,this.add(i);let a=new Ho(Jo,Yo,e,t);a.layers=this.layers,this.add(a);let o=new Ho(Jo,Yo,e,t);o.layers=this.layers,this.add(o);let s=new Ho(Jo,Yo,e,t);s.layers=this.layers,this.add(s);let c=new Ho(Jo,Yo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends Ho{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Qo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$o.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $o(){this._document.hidden===!1&&this.reset()}var es=`\\[\\]\\.:\\/`,ts=RegExp(`[\\[\\]\\.:\\/]`,`g`),ns=`[^\\[\\]\\.:\\/]`,rs=`[^`+es.replace(`\\.`,``)+`]`,is=`((?:WC+[\\/:])*)`.replace(`WC`,ns),as=`(WCOD+)?`.replace(`WCOD`,rs),os=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ns),ss=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ns),cs=RegExp(`^`+is+as+os+ss+`$`),ls=[`material`,`materials`,`bones`,`map`],us=class{constructor(e,t,n){let r=n||ds.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ds=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ts,``)}static parseTrackName(e){let t=cs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ls.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ds.Composite=us,ds.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ds.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ds.prototype.GetterByBindingType=[ds.prototype._getValue_direct,ds.prototype._getValue_array,ds.prototype._getValue_arrayElement,ds.prototype._getValue_toArray],ds.prototype.SetterByBindingTypeAndVersioning=[[ds.prototype._setValue_direct,ds.prototype._setValue_direct_setNeedsUpdate,ds.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ds.prototype._setValue_array,ds.prototype._setValue_array_setNeedsUpdate,ds.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ds.prototype._setValue_arrayElement,ds.prototype._setValue_arrayElement_setNeedsUpdate,ds.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ds.prototype._setValue_fromArray,ds.prototype._setValue_fromArray_setNeedsUpdate,ds.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fs=new G,ps=class{constructor(e,t,n=0,r=1/0){this.ray=new Vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fs),this}intersectObject(e,t=!0,n=[]){return hs(e,this,n,t),n.sort(ms),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hs(e[r],this,n,t);return n.sort(ms),n}};function ms(e,t){return e.distance-t.distance}function hs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function gs(e,t,n,r){let i=_s(r);switch(n){case rt:return e*t;case ct:case lt:return e*t/i.components*i.byteLength;case ut:case dt:return e*t*2/i.components*i.byteLength;case it:return e*t*3/i.components*i.byteLength;case at:case ft:return e*t*4/i.components*i.byteLength;case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vt:case bt:return Math.max(e,16)*Math.max(t,8)/4;case _t:case yt:return Math.max(e,8)*Math.max(t,8)/2;case xt:case St:case wt:case Tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ct:case Et:case Dt:case Ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case At:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case jt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Mt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Pt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ft:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case It:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Lt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case zt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Bt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Vt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ht:case Ut:case Wt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Gt:case Kt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qt:case Jt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _s(e){switch(e){case We:case Ge:return{byteLength:1,components:1};case qe:case Ke:case Ze:return{byteLength:2,components:1};case Qe:case $e:return{byteLength:2,components:4};case Ye:case Je:case Xe:return{byteLength:4,components:1};case tt:case nt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function vs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ys(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},bs={basic:{uniforms:Ua([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Ua([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Ua([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Ua([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Ua([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Ua([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Ua([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Ua([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Ua([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Ua([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Ua([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Ua([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Ua([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};bs.physical={uniforms:Ua([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var xs={r:0,b:0,g:0},Ss=new G,Cs=new U;Cs.set(-1,0,0,0,1,0,0,0,1);function ws(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new Aa(1,1,1),new Xa({name:`BackgroundCubeMaterial`,uniforms:Ha(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ss.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cs),l.material.toneMapped=W.getTransfer(i.colorSpace)!==sn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new Ra(2,2),new Xa({name:`BackgroundMaterial`,uniforms:Ha(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==sn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(xs,Ka(e)),n.buffers.color.setClear(xs.r,xs.g,xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ts(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Es(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ds(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Os(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pi,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ks=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Aa(5,5,5),i=new Xa({name:`CubemapFromEquirect`,uniforms:Ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ve),new Xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},As=256,js=3,Ms=20,Ns=256,Ps=16,Fs=3,Is=new H,Ls=new K,Rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new J(new Aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Is}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ls));let h=new Xo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(As,kn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?As:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zs(e,!1,!1),n=Math.log2(e)-js;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ws()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vs(),this._integrationMaterial=Hs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ps);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Fs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ns*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Us());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function zs(e,t,n){return new ks(e,{minFilter:Ue,generateMipmaps:t,type:Ze,colorSpace:an,depthBuffer:n})}function Bs(e,t,n){return new Xa({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Vs(){return Bs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ns}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hs(){return Bs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ps}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Us(){return Bs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ms}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ws(){return Bs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gs(){return Bs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ks(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ks(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function qs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Js(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vi:_i)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ys(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Xs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Zs(e,t,n){let r=new WeakMap,i=new Xn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new $n(h,p,m,u);g.type=Xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Qs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var $s={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ec(e,t,n,r,i,a){let o=new Qn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ai;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new Go(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Qn(t,n,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(t,n,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Da(t,n),a===!0&&(l.format=st,l.type=et)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=$s[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var tc=new Yn,nc=new Da(1,1),rc=new Oa(1),ic=new $n,ac=new er,oc=new Ta,sc=[],cc=[],lc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function fc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sc[i];if(a===void 0&&(a=new Float32Array(i),sc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hc(e,t){let n=cc[t];n===void 0&&(n=new Int32Array(t),cc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2fv(this.addr,t),mc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pc(n,t))return;e.uniform3fv(this.addr,t),mc(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4fv(this.addr,t),mc(n,t)}}function bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;dc.set(r),e.uniformMatrix2fv(this.addr,!1,dc),mc(n,r)}}function xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;uc.set(r),e.uniformMatrix3fv(this.addr,!1,uc),mc(n,r)}}function Sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;lc.set(r),e.uniformMatrix4fv(this.addr,!1,lc),mc(n,r)}}function Cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2iv(this.addr,t),mc(n,t)}}function Tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3iv(this.addr,t),mc(n,t)}}function Ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4iv(this.addr,t),mc(n,t)}}function Dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2uiv(this.addr,t),mc(n,t)}}function kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3uiv(this.addr,t),mc(n,t)}}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4uiv(this.addr,t),mc(n,t)}}function jc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc,n.setTexture2D(t||a,i)}function Nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ac,i)}function Pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc,n.setTextureCube(t||a,i)}function Fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ic,i)}function Ic(e){switch(e){case 5126:return gc;case 35664:return _c;case 35665:return vc;case 35666:return yc;case 35674:return bc;case 35675:return xc;case 35676:return Sc;case 5124:case 35670:return Cc;case 35667:case 35671:return wc;case 35668:case 35672:return Tc;case 35669:case 35673:return Ec;case 5125:return Dc;case 36294:return Oc;case 36295:return kc;case 36296:return Ac;case 35678:case 36198:case 36298:case 36306:case 35682:return Mc;case 35679:case 36299:case 36307:return Nc;case 35680:case 36300:case 36308:case 36293:return Pc;case 36289:case 36303:case 36311:case 36292:return Fc}}function Lc(e,t){e.uniform1fv(this.addr,t)}function Rc(e,t){let n=fc(t,this.size,2);e.uniform2fv(this.addr,n)}function zc(e,t){let n=fc(t,this.size,3);e.uniform3fv(this.addr,n)}function Bc(e,t){let n=fc(t,this.size,4);e.uniform4fv(this.addr,n)}function Vc(e,t){let n=fc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hc(e,t){let n=fc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Uc(e,t){let n=fc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wc(e,t){e.uniform1iv(this.addr,t)}function Gc(e,t){e.uniform2iv(this.addr,t)}function Kc(e,t){e.uniform3iv(this.addr,t)}function qc(e,t){e.uniform4iv(this.addr,t)}function Jc(e,t){e.uniform1uiv(this.addr,t)}function Yc(e,t){e.uniform2uiv(this.addr,t)}function Xc(e,t){e.uniform3uiv(this.addr,t)}function Zc(e,t){e.uniform4uiv(this.addr,t)}function Qc(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function $c(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ac,a[e])}function el(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tl(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ic,a[e])}function nl(e){switch(e){case 5126:return Lc;case 35664:return Rc;case 35665:return zc;case 35666:return Bc;case 35674:return Vc;case 35675:return Hc;case 35676:return Uc;case 5124:case 35670:return Wc;case 35667:case 35671:return Gc;case 35668:case 35672:return Kc;case 35669:case 35673:return qc;case 5125:return Jc;case 36294:return Yc;case 36295:return Xc;case 36296:return Zc;case 35678:case 36198:case 36298:case 36306:case 35682:return Qc;case 35679:case 36299:case 36307:return $c;case 35680:case 36300:case 36308:case 36293:return el;case 36289:case 36303:case 36311:case 36292:return tl}}var rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ic(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nl(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function sl(e,t){e.seq.push(t),e.map[t.id]=t}function cl(e,t,n){let r=e.name,i=r.length;for(ol.lastIndex=0;;){let a=ol.exec(r),o=ol.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sl(n,l===void 0?new rl(s,e,t):new il(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new al(s),sl(n,e)),n=e}}}var ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ul(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dl=37297,fl=0;function pl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ml=new U;function hl(e){W._getMatrix(ml,W.workingColorSpace,e);let t=`mat3( ${ml.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case on:return[t,`LinearTransferOETF`];case sn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pl(e.getShaderSource(t),r)}return i}function _l(e,t){let n=hl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function yl(e,t){let n=vl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bl=new H;function xl(){return W.getLuminanceCoefficients(bl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bl.x.toFixed(4)}, ${bl.y.toFixed(4)}, ${bl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Sl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tl).join(`
`)}function Cl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tl(e){return e!==``}function El(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ol=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(e){return e.replace(Ol,Al)}function Al(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return kl(n)}var jl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(e){return e.replace(jl,Nl)}function Nl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Fl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Il(e){return Fl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ll={302:`ENVMAP_MODE_REFRACTION`};function Rl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ll[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zl[e.combine]||`ENVMAP_BLENDING_NONE`}function Vl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Il(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Rl(n),d=Bl(n),f=Sl(n),p=Cl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(h=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tl).join(`
`),g=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:yl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,_l(`linearToOutputTexel`,n.outputColorSpace),xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tl).join(`
`)),o=kl(o),o=El(o,n),o=Dl(o,n),s=kl(s),s=El(s,n),s=Dl(s,n),o=Ml(o),s=Ml(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ul(i,i.VERTEX_SHADER,v),x=ul(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gl(i,b,`vertex`),n=gl(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ll(i,m),w=wl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Hl=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=Hl++,this.code=e,this.usedTimes=0}};function Gl(e){return e===1030||e===37490||e===36285}function Kl(e,t,n,r,i,a){let o=new dr,s=new Ul,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=bs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Ie.length-1:null,envMapSize:re?Ie[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Gl(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=bs[t];n=qa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Vl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ql(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jl),r.length>1&&r.sort(t||Yl),i.length>1&&i.sort(t||Yl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xl,e.set(t,[i])):n>=r.length?(i=new Xl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ql(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new K};break;case`SpotLight`:n={position:new H,direction:new H,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function $l(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var eu=0;function tu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nu(e){let t=new Ql,n=$l(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new G,o=new G;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ru(e){let t=new nu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function iu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ru(e),t.set(n,[a])):r>=i.length?(a=new ru(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var au=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ou=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,su=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],cu=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],lu=new G,uu=new H,du=new H;function fu(e,t,n){let r=new ha,i=new V,a=new V,o=new Xn,s=new $a,c=new eo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:au,fragmentShader:ou}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ai;m.setAttribute(`position`,new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new J(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Qn(i.x,i.y,{format:ut,type:Ze,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Da(i.x,i.y,Xe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ot,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Re,d.map.depthTexture.magFilter=Re}else l.isPointLight?(d.map=new ks(i.x),d.map.depthTexture=new Oa(i.x,Ye)):(d.map=new Qn(i.x,i.y),d.map.depthTexture=new Da(i.x,i.y,Ye)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ot,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Re,d.map.depthTexture.magFilter=Re);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uu.setFromMatrixPosition(l.matrixWorld),e.position.copy(uu),du.copy(e.position),du.add(su[t]),e.up.copy(cu[t]),e.lookAt(du),e.updateMatrixWorld(),n.makeTranslation(-uu.x,-uu.y,-uu.z),lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qn(i.x,i.y,{format:ut,type:Ze}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pu(e,t){function n(){let t=!1,n=new Xn,r=null,i=new Xn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Xn().fromArray(ie),se=new Xn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Fe,viewport:Ie,reset:ze}}function mu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?on:W.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Fe]:e.REPEAT,[Ie]:e.CLAMP_TO_EDGE,[Le]:e.MIRRORED_REPEAT},ae={[Re]:e.NEAREST,[ze]:e.NEAREST_MIPMAP_NEAREST,[Be]:e.NEAREST_MIPMAP_LINEAR,[Ve]:e.LINEAR,[He]:e.LINEAR_MIPMAP_NEAREST,[Ue]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===st,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=gs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===st,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function hu(e,t){function n(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_u=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xa({vertexShader:gu,fragmentShader:_u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new vu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Ho;T.viewport=new Xn;let E=new Ho;E.viewport=new Xn;let D=[T,E],O=new Zo,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ar,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ar,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ar,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?st:ot,a=_.stencil?et:Ye);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Qn(d.textureWidth,d.textureHeight,{format:at,type:We,depthTexture:new Da(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qn(f.framebufferWidth,f.framebufferHeight,{format:at,type:We,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ho,o.layers.enable(n),o.viewport=new Xn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ka,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new vs;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},bu=new G,xu=new U;xu.set(-1,0,0,0,1,0,0,0,1);function Su(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ka(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Cu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var wu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tu=null;function Eu(){return Tu===null&&(Tu=new na(wu,16,16,ut,Ze),Tu.name=`DFG_LUT`,Tu.minFilter=Ve,Tu.magFilter=Ve,Tu.wrapS=Ie,Tu.wrapT=Ie,Tu.generateMipmaps=!1,Tu.needsUpdate=!0),Tu}var Du=class{constructor(e={}){let{canvas:t=hn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=We}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ft,dt,lt]),g=new Set([We,Ye,qe,et,Qe,$e]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=rn;let j=0,ee=0,M=null,N=-1,te=null,ne=new Xn,re=new Xn,ie=null,ae=new K(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Xn(0,0,se,ce),pe=new Xn(0,0,se,ce),me=!1,he=new ha,ge=new _a,_e=!1,ve=!1,ye=new G,be=new H,xe=new Xn,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ge,Ke,Je;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Xe()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),z(`WebGLRenderer: `+e.message),e}function Xe(){Ee=new qs(P),Ee.init(),Ge=new hu(P,Ee),De=new Ds(P,Ee,e,Ge),F=new pu(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new Xs(P),I=new ql,L=new mu(P,Ee,F,I,De,Ge,Oe),ke=new Ks(T),Ae=new ys(P),Ke=new Ts(P,Ae),je=new Js(P,Ae,Oe,Ke),Me=new Qs(P,je,Ae,Ke,Oe),Be=new Zs(P,De,L),Le=new Os(I),Ne=new Kl(T,ke,Ee,De,Ke,Le),Pe=new Su(T,I),Fe=new Zl,Ie=new iu(Ee),ze=new ws(T,ke,F,Me,p,s),Re=new fu(T,Me,De),Je=new Cu(P,Oe,De,F),Ve=new Es(P,Ee,Oe),He=new Ys(P,Ee,Oe),Oe.programs=Ne.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Fe,T.shadowMap=Re,T.state=F,T.info=Oe}m!==1009&&(w=new ec(m,t.width,t.height,o,r,i));let tt=new yu(T,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){tt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ze.getClearColor(),r=ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),ze.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),I.dispose(),ke.dispose(),Me.dispose(),je.dispose(),Ke.dispose(),Je.dispose(),Ne.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,mt),tt.removeEventListener(`sessionend`,ht),gt.stop()};function nt(e){e.preventDefault(),_n(`WebGLRenderer: Context Lost.`),E=!0}function rt(){_n(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Re.enabled,n=Re.autoUpdate,r=Re.needsUpdate,i=Re.type;Xe(),Oe.autoReset=e,Re.enabled=t,Re.autoUpdate=n,Re.needsUpdate=r,Re.type=i}function it(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){st(e),I.remove(e)}function st(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ke.setup(i,r,s,n,c);let h,g=Ve;if(c!==null&&(h=Ae.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Le.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ie.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),_e===!0&&Le.setGlobalState(this.clippingPlanes,t),D!==null&&Re.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function pt(e){ut&&ut(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new vs;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ut=e,tt.setAnimationLoop(e),e===null?gt.stop():gt.start()},tt.addEventListener(`sessionstart`,mt),tt.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ie.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,dn,t.reversedDepth),ve=this.localClippingEnabled,_e=Le.init(this.clippingPlanes,ve),b=Fe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,T.sortObjects)}_t(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ce&&ze.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Le.beginShadows();let i=x.state.shadowsArray;if(Re.render(i,e,t),_e===!0&&Le.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Ce&&ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(b,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Ce&&ze.render(e),vt(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ke.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Le.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Me.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Le.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Qn(1,1,{generateMipmaps:!0,type:e?Ze:We,minFilter:Ue,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ze.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Le.setGlobalState(T.clippingPlanes,r),bt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ne.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ll.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===N;Le.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wt(r,t,i,s,h):Ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Be.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Eu()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ot(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ll.upload(P,Tt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ll.upload(P,Tt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Je.update(n,w),Je.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}N=-1};function At(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Ge.convert(c),Ge.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Ge.convert(l),Ge.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ge.convert(t.format),_=Ge.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}},Ou={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},ku=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Au=new Go(-1,1,1,-1,0,1),ju=new class extends Ai{constructor(){super(),this.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new q([0,2,0,0,2,0],2))}},Mu=class{constructor(e){this._mesh=new J(ju,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Au)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Nu=class extends ku{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xa?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qa.clone(e.uniforms),this.material=new Xa({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Mu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Pu=class extends ku{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Fu=class extends ku{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Iu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nu(Ou),this.copyPass.material.blending=0,this.timer=new Qo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Pu!==void 0&&(r instanceof Pu?n=!0:r instanceof Fu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Lu=class extends ku{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ru={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},zu=class e extends ku{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(i,a,{type:Ze,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Qn(i,a,{type:Ze,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Qn(i,a,{type:Ze,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ru;this.highPassUniforms=qa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xa({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qa.clone(Ou.uniforms),this.blendMaterial=new Xa({uniforms:this.copyUniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new Mu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Xa({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Xa({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};zu.BlurDirectionX=new V(1,0),zu.BlurDirectionY=new V(0,1);var Bu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Vu=class extends ku{constructor(){super(),this.isOutputPass=!0,this.uniforms=qa.clone(Bu.uniforms),this.material=new Za({name:Bu.name,uniforms:this.uniforms,vertexShader:Bu.vertexShader,fragmentShader:Bu.fragmentShader}),this._fsQuad=new Mu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},W.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Hu={fire:0,spark:1,smoke:2,glow:3},Uu=`
attribute vec3 aVel; attribute vec4 aInfo; attribute vec3 aColor; attribute vec2 aPhys;
uniform float uTime; uniform float uScale;
varying vec3 vColor; varying float vK; varying float vKind; varying float vSeed;
void main(){
  float born = aInfo.x, life = aInfo.y, size = aInfo.z, kind = aInfo.w;
  float t = uTime - born, k = t / life;
  vKind = kind; vColor = aColor; vK = k; vSeed = fract(born * 13.7 + position.x * 3.1);
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  float drag = aPhys.y;                                      // 阻力：速度隨時間指數衰減
  float dt = drag > 0.0 ? (1.0 - exp(-drag * t)) / drag : t;
  vec3 p = position + aVel * dt + vec3(0.0, -0.5 * aPhys.x * t * t, 0.0);
  if (kind < 0.5) p.x += sin(t * 9.0 + vSeed * 20.0) * 0.12 * k;   // 火焰左右搖曳
  if (kind > 1.5 && kind < 2.5) p.y = max(p.y, 0.1);
  p.y = max(p.y, 0.03);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = size;
  if (kind < 0.5) s *= (1.0 - k * 0.55) * (0.6 + 0.4 * smoothstep(0.0, 0.12, k));
  else if (kind < 1.5) s *= 1.0 - k * 0.7;
  else if (kind < 2.5) s *= 0.5 + k * 1.6;
  else s *= 1.0 - k * 0.3;
  gl_PointSize = min(220.0, s * uScale / max(0.3, -mv.z));
}`,Wu=`
uniform float uGain; varying vec3 vColor; varying float vK; varying float vKind; varying float vSeed;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0;
  if (d > 1.0) discard;
  vec3 col; float a;
  if (vKind < 0.5) {                                         // 火焰：白芯→主色→暗→滅
    // 火舌：上窄下寬的水滴形（gl_PointCoord 的 y 往下），往上飄時像一條條火焰
    float wdt = 0.5 * sqrt(clamp(c.y + 0.55, 0.0, 1.0)) + 0.06;
    float fd = length(vec2(c.x / wdt * 0.5, c.y)) * 2.0;
    float core = smoothstep(1.0, 0.0, mix(d, fd, 0.85));
    vec3 hot = mix(vec3(1.0), vColor, smoothstep(0.0, 0.18, vK));
    col = mix(hot, vColor * 0.35, smoothstep(0.35, 1.0, vK));
    a = pow(core, 2.2) * (1.0 - smoothstep(0.5, 1.0, vK)) * 0.7;
  } else if (vKind < 1.5) {                                  // 火花
    a = smoothstep(1.0, 0.1, d) * (1.0 - vK); col = mix(vec3(1.0), vColor, vK);
  } else {                                                   // 魔光
    a = pow(smoothstep(1.0, 0.0, d), 2.0) * (1.0 - vK); col = vColor;
  }
  a *= uGain; if (a < 0.01) discard;
  gl_FragColor = vec4(col * a, a);
}`,Gu=`
uniform float uGain; varying vec3 vColor; varying float vK; varying float vSeed;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0;
  float n = 0.85 + 0.15 * sin(atan(c.y, c.x) * 5.0 + vSeed * 30.0);   // 邊緣不規則一點
  float a = smoothstep(n, 0.2, d) * 0.42 * smoothstep(0.0, 0.12, vK) * (1.0 - vK) * uGain;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
}`,Ku=class{constructor(e,t,n,r,i){this.cap=t,this.next=0,this.dirtyFrom=t,this.dirtyTo=-1;let a=this.geo=new Ai,o=e=>new gi(new Float32Array(t*e),e).setUsage(un);this.aPos=o(3),this.aVel=o(3),this.aInfo=o(4),this.aColor=o(3),this.aPhys=o(2),this.aInfo.array.fill(-1e3),a.setAttribute(`position`,this.aPos),a.setAttribute(`aVel`,this.aVel),a.setAttribute(`aInfo`,this.aInfo),a.setAttribute(`aColor`,this.aColor),a.setAttribute(`aPhys`,this.aPhys),this.uniforms={uTime:{value:0},uScale:{value:300},uGain:{value:1}},this.points=new Ca(a,new Xa({uniforms:this.uniforms,vertexShader:Uu,fragmentShader:n,transparent:!0,depthWrite:!1,blending:r})),this.points.frustumCulled=!1,this.points.renderOrder=i,e.add(this.points)}write(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.next;this.next=(this.next+1)%this.cap,this.aPos.array.set([e,t,n],h*3),this.aVel.array.set([r,i,a],h*3),this.aInfo.array.set([o,s,c,l],h*4),this.aColor.array.set([u,d,f],h*3),this.aPhys.array.set([p,m],h*2),h<this.dirtyFrom&&(this.dirtyFrom=h),h>this.dirtyTo&&(this.dirtyTo=h)}flush(e){if(this.uniforms.uTime.value=e,!(this.dirtyTo<0)){for(let[e,t]of[[this.aPos,3],[this.aVel,3],[this.aInfo,4],[this.aColor,3],[this.aPhys,2]])e.clearUpdateRanges(),e.addUpdateRange(this.dirtyFrom*t,(this.dirtyTo-this.dirtyFrom+1)*t),e.needsUpdate=!0;this.dirtyFrom=this.cap,this.dirtyTo=-1}}},qu=class{constructor(e,{cap:t=14e3,smokeCap:n=3e3}={}){this.add=new Ku(e,t,Wu,2,7),this.smoke=new Ku(e,n,Gu,1,4),this.time=0,this.c=new K,this.budget=1}setGain(e){this.add.uniforms.uGain.value=e,this.smoke.uniforms.uGain.value=Math.min(1,e+.2),this.budget=Math.max(.35,e)}setViewport(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.add.uniforms.uScale.value=n,this.smoke.uniforms.uScale.value=n}emit(e,t,n,r){if(this.off)return;let i=Math.round((r.n??20)*this.budget),a=r.kind??Hu.fire,o=a===Hu.smoke?this.smoke:this.add;this.c.set(r.color??0xffffff);let{r:s,g:c,b:l}=this.c,u=r.speed??4,d=r.up??0,f=r.spread??0,p=r.life??.8,m=r.size??.5,h=r.grav??0,g=r.drag??1.5;for(let _=0;_<i;_++){let i,_,v;if(r.dir){let e=r.cone??.3;i=r.dir.x+(Math.random()-.5)*e,_=r.dir.y+(Math.random()-.5)*e,v=r.dir.z+(Math.random()-.5)*e}else{let e=Math.random()*6.283,t=r.flat?Math.random()*.3:Math.random()*2-1,n=Math.sqrt(1-t*t);i=Math.cos(e)*n,_=Math.abs(t)*(r.hemi===!1?Math.sign(t):1),v=Math.sin(e)*n}let y=u*(.35+Math.random()*.65),b=e+(Math.random()-.5)*f,x=t+(Math.random()-.5)*f*(r.flat?.1:.5),S=n+(Math.random()-.5)*f,C=.75+Math.random()*.5;o.write(b,x,S,i*y,_*y+d*(.6+Math.random()*.6),v*y,this.time-Math.random()*(r.stagger??0),p*C,m*(.6+Math.random()*.8),a,s*C,c*C,l*C,h,g)}}burn(e,t,n,r,i,a,{height:o=1,size:s=.9,smoke:c=2763312}={}){let l=i*a*this.budget,u=Math.floor(l);Math.random()<l-u&&u++,this.c.set(r);let{r:d,g:f,b:p}=this.c;for(let i=0;i<u;i++){let i=Math.random()*6.283,a=Math.sqrt(Math.random())*n;this.add.write(e+Math.cos(i)*a,.1,t+Math.sin(i)*a,(Math.random()-.5)*.5,1.6*o+Math.random()*1.8*o,(Math.random()-.5)*.5,this.time,.5+Math.random()*.5,s*(.6+Math.random()*.8),Hu.fire,d,f,p,-.5,1.2),c&&Math.random()<.12&&(this.c.set(c),this.smoke.write(e+Math.cos(i)*a,1.2*o,t+Math.sin(i)*a,(Math.random()-.5)*.4,1.5+Math.random(),(Math.random()-.5)*.4,this.time,1.6+Math.random(),2.2,Hu.smoke,this.c.r,this.c.g,this.c.b,-.2,.6),this.c.set(r))}}update(e){this.time+=e,this.add.flush(this.time),this.smoke.flush(this.time)}},Ju={village:{sky:[2364990,0xd4583a,0xffb36a],fog:8011316,fogNear:18,fogFar:58,ground:[.13,.32,.26],tree:[3820074,4868648,5913120],rock:6969938,tuft:6974e3,hemi:[0xffb08a,2759192,.85],sun:[0xff8a40,1.5,[-40,18,-30]],houses:14,fires:!0,embers:0xff8a3a,pillar:6969946,mtn:[3808810,2756640]},hamlet:{sky:[4881104,0xf0c890,0xffe0b0],fog:0xe0c8a8,fogNear:20,fogFar:70,ground:[.24,.42,.42],tree:[3832394,4885072,5937736],rock:0x9a9088,tuft:6987840,hemi:[0xfff0d8,5925434,1.05],sun:[0xffd8a0,1.4,[-40,30,-20]],houses:10,trees:90,embers:0xffe8a0,pillar:0x9a8a7a},camp:{sky:[2767466,0xd08a6a,0xffc890],fog:0x9a7a70,fogNear:18,fogFar:64,ground:[.12,.3,.3],tree:[3103290,3828288,4880960],rock:8024168,tuft:5929530,hemi:[0xffd0b0,2763322,.75],sun:[0xff9a5a,1,[-40,14,-30]],houses:8,fires:!0,smolder:!0,trees:70,innerTrees:0,pillar:6969946,mtn:[3811898,2759210]},forest:{sky:[2771520,8034954,0xb8d0c0],fog:9087130,fogNear:4,fogFar:30,ground:[.3,.32,.18],tree:[2054708,2779706,3832378],rock:8030842,tuft:4885050,hemi:[0xcfffe0,2771498,1],sun:[0xe8ffd8,1.1,[20,60,30]],trees:260,embers:0xc8ffb0,mtn:[2767412,1714724]},desert:{sky:[3836624,0xf0d0a0,0xffe8c0],fog:0xe8c898,fogNear:24,fogFar:66,ground:[.1,.5,.62],tree:[6982202,8034880,5929520],rock:0xc09a6a,tuft:0xb09a50,hemi:[0xfff0d0,9071162,1.1],sun:[0xfff0c0,1.7,[30,70,10]],trees:30},frost:{sky:[4876960,0xc0d8f0,0xf0f8ff],fog:0xd0e0f0,fogNear:16,fogFar:56,ground:[.58,.25,.82],tree:[0xd8e8f0,0x9ab8c8,8034472],rock:0xa0b0c0,tuft:0xc0d8e8,hemi:[0xe0f0ff,6978202,1.1],sun:[0xe0f0ff,1.2,[20,50,-30]],embers:0xffffff},void:{sky:[656408,3807834,6957706],fog:2756672,fogNear:14,fogFar:52,ground:[.76,.3,.16],tree:[3811930,4860522,2759242],rock:4864618,tuft:5913226,hemi:[0xb08aff,1706538,.9],sun:[0xd0a0ff,1,[0,60,0]],trees:40,embers:0xc08aff}},Yu=(e,t={})=>new Qa({color:e,flatShading:!0,...t});function Xu(e,{arena:t=46,theme:n=`village`,seed:r=7,variant:i=``}={}){let a=Ju[n]||Ju.village,o=ie(r),s=/_s3|boss/.test(i)?2:+!!/_s2/.test(i),c=(e,t)=>new K(e).multiplyScalar(1-t).getHex(),l=s?{...a,fog:c(a.fog,s*.18),sky:a.sky.map(e=>c(e,s*.2)),fogNear:(a.fogNear??22)*(1-s*.2),fogFar:(a.fogFar??62)*(1-s*.12),hemi:a.hemi&&[a.hemi[0],a.hemi[1],a.hemi[2]*(1-s*.15)],trees:Math.round((a.trees??140)*(1+s*.35))}:a;e.background=new K(l.fog),e.fog=new Ir(l.fog,l.fogNear??22,l.fogFar??62);let u={top:{value:new K(l.sky[0])},mid:{value:new K(l.sky[1])},bot:{value:new K(l.sky[2])}},d=new J(new Ba(300,16,8),new Xa({uniforms:u,side:1,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`uniform vec3 top, mid, bot; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0. ? mix(mid, top, pow(min(1., h * 1.6), .8)) : mix(mid, bot, min(1., -h * 6.)); gl_FragColor = vec4(c, 1.); }`}));d.renderOrder=-10,e.add(d);let[f,p,m]=l.hemi||[0xe4f4ff,5933626,1.1];e.add(new Ao(f,p,m));let[h,g,_]=l.sun||[0xfff0d2,1.5,[30,60,20]],v=new qo(h,g);v.position.set(..._),e.add(v);let y=t+40,b=new ja(y,48,0,Math.PI*2).toNonIndexed(),x=new J(Zu(y,18,48,l,o),new Qa({vertexColors:!0,flatShading:!0,side:2}));x.name=`ground`,e.add(x),b.dispose();let S=new Ma(.5,.8,3.2,5);S.translate(0,1.6,0);let C=new da(S,Yu(l.pillar||9276320,{emissive:3811946,emissiveIntensity:.4}),40),w=new Dr;for(let e=0;e<40;e++){let n=e/40*Math.PI*2;w.position.set(Math.cos(n)*(t+.6),0,Math.sin(n)*(t+.6)),w.rotation.y=n,w.scale.setScalar(o.range(.8,1.2)),w.updateMatrix(),C.setMatrixAt(e,w.matrix)}e.add(C);let T=new J(new za(t-.4,t+.4,96),new Hi({color:0xb8a0ff,transparent:!0,opacity:.35,side:2,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.y=.03,e.add(T);let E=new Ma(.25,.4,2.4,5);E.translate(0,1.2,0);let D=new Na(2,4.6,6);D.translate(0,4.4,0);let O=[];for(let e=0;e<(l.trees??140);e++){let e=o.range(0,Math.PI*2),n=o.range(t+3,t+34);O.push([Math.cos(e)*n,Math.sin(e)*n,o.range(.9,1.7)])}for(let e=0;e<(l.innerTrees??14);e++){let e=o.range(0,Math.PI*2),n=o.range(14,t-6);O.push([Math.cos(e)*n,Math.sin(e)*n,o.range(.8,1.2)])}let k=new da(E,Yu(8016432),O.length),A=l.tree.map(e=>new da(D,Yu(e),O.length)),j=A.map(()=>0);O.forEach(([e,t,n],r)=>{w.position.set(e,0,t),w.rotation.set(0,o.range(0,6),0),w.scale.setScalar(n),w.updateMatrix(),k.setMatrixAt(r,w.matrix);let i=r%A.length;A[i].setMatrixAt(j[i]++,w.matrix)}),A.forEach((t,n)=>{t.count=j[n],e.add(t)}),e.add(k);let ee=O.filter(([e,n])=>Math.hypot(e,n)<t).map(([e,t,n])=>({x:e,z:t,r:.6*n})),M=new da(new Fa(1,0),Yu(l.rock),50);for(let e=0;e<50;e++){let n=o.range(0,6.28),r=o.range(6,t+20);w.position.set(Math.cos(n)*r,.15,Math.sin(n)*r),w.scale.set(o.range(.3,1.2),o.range(.2,.7),o.range(.3,1.1)),w.rotation.set(o.next(),o.range(0,3),o.next()),w.updateMatrix(),M.setMatrixAt(e,w.matrix),r<t-1&&w.scale.y>.35&&ee.push({x:w.position.x,z:w.position.z,r:Math.max(w.scale.x,w.scale.z)*.85})}e.add(M);let N=new Na(.16,.6,3);N.translate(0,.3,0);let te=new da(N,Yu(l.tuft||6270524),700);for(let e=0;e<700;e++){let n=o.range(0,6.28),r=Math.sqrt(o.next())*(t+10);w.position.set(Math.cos(n)*r,0,Math.sin(n)*r),w.rotation.set(o.range(-.3,.3),o.range(0,3),0),w.scale.setScalar(o.range(.5,1)),w.updateMatrix(),te.setMatrixAt(e,w.matrix)}e.add(te);let[ne,re]=l.mtn||[8228771,4872816],ae=Yu(ne,{fog:!1,emissive:re,emissiveIntensity:.5});for(let t=0;t<14;t++){let n=t/14*Math.PI*2+o.range(-.1,.1),r=o.range(40,80),i=new J(new Na(r*.9,r,5),ae);i.position.set(Math.cos(n)*190,r/2-6,Math.sin(n)*190),e.add(i)}let oe=[],se=[];if(l.houses){let n=new Aa(1,1,1);n.translate(0,.5,0);let r=new Na(.85,.8,4);r.rotateY(Math.PI/4),r.translate(0,1.4,0);let i=l.houses*2,a=new da(n,Yu(0xb08a60,{emissive:3809296,emissiveIntensity:.4}),i),s=new da(r,Yu(9058858),i),c=new da(n,Yu(3810328,{emissive:6953472,emissiveIntensity:.6}),i),u=new Aa(.22,1,.22);u.translate(0,.5,0);let d=new da(u,Yu(1708560),i*3),f=0,p=0,m=0;for(let e=0;e<i;e++){let e=o.range(0,Math.PI*2),n=o.range(t+2,t+14),r=Math.cos(e)*n,i=Math.sin(e)*n,u=o.range(3.5,5.5),h=o.range(2.6,3.6),g=o.range(3.5,5);w.position.set(r,0,i),w.rotation.set(0,o.range(0,3.14),0),w.scale.set(u,h,g),w.updateMatrix();let _=!!l.fires&&o.chance(.55);if((_?c:a).setMatrixAt(_?m++:p++,w.matrix),_||s.setMatrixAt(p-1,w.matrix),_){oe.push({x:r,z:i,y:h,s:Math.max(u,g)*.45,ph:o.range(0,6)}),se.push({x:r,y:h,z:i});for(let e=0;e<3;e++){let e=new Dr;e.position.set(r+o.range(-u,u)*.4,h*o.range(.6,1),i+o.range(-g,g)*.4),e.rotation.set(o.range(-.9,.9),o.range(0,3),o.range(.6,1.3)),e.scale.set(1,o.range(2.5,4.5),1),e.updateMatrix(),d.setMatrixAt(f++,e.matrix)}}}a.count=p,s.count=p,c.count=m,d.count=f,e.add(a,s,c,d)}let ce=null,le=[];l.fires&&oe.length&&(ce=new da(new Ia(1,0),new Qa({color:2762278,transparent:!0,opacity:.38,depthWrite:!1,flatShading:!0}),oe.length*4),ce.instanceMatrix.setUsage(un),e.add(ce),oe.forEach(e=>{for(let t=0;t<4;t++)le.push({x:e.x,z:e.z,y0:e.y,ph:t/4+o.range(0,.2),s:e.s})}));let ue=null;if(l.fires&&!l.smolder&&oe.length){let t=new Na(1,2.4,6);t.translate(0,1.2,0),ue=new da(t,new Hi({color:0xff7a2a,transparent:!0,opacity:.85,blending:2,depthWrite:!1,fog:!1}),oe.length*2),ue.instanceMatrix.setUsage(un),e.add(ue)}return{ground:x,sky:d,obstacles:ee,update:e=>{ce&&(le.forEach((t,n)=>{let r=(e*.09+t.ph)%1,i=t.s*(.7+r*2.2);w.position.set(t.x+Math.sin(e*.3+n)*r*3+r*4,t.y0+1+r*22,t.z+r*2),w.rotation.set(e*.1+n,n,0),w.scale.set(i,i*.8,i),w.updateMatrix(),ce.setMatrixAt(n,w.matrix)}),ce.instanceMatrix.needsUpdate=!0),ue&&(oe.forEach((t,n)=>{for(let r=0;r<2;r++){let i=.75+.25*Math.sin(e*(7+r*3)+t.ph+r);w.position.set(t.x+(r?.6:-.4),t.y*.75,t.z+(r?-.3:.4)),w.rotation.set(0,e+t.ph,0),w.scale.set(t.s*(r?.6:.9),t.s*i*(r?1.2:1.6),t.s*(r?.6:.9)),w.updateMatrix(),ue.setMatrixAt(n*2+r,w.matrix)}}),ue.instanceMatrix.needsUpdate=!0)},emberSpots:se,emberColor:l.embers??null,debrisColor:l.rock??null}}function Zu(e,t,n,r,i){let a=[],o=[],s=new K,c=(r,i)=>{let a=(r/t)**1.3*e,o=i/n*Math.PI*2+r%2*(Math.PI/n),s=a>e*.72?(a-e*.72)*.25*(1+Math.sin(o*5)):0;return[Math.cos(o)*a,s,Math.sin(o)*a]};for(let e=0;e<t;e++)for(let t=0;t<n;t++){let n=c(e,t),l=c(e,t+1),u=c(e+1,t),d=c(e+1,t+1);for(let e of[[n,u,l],[l,u,d]]){s.setHSL(r.ground[0]+i.range(-.025,.02),r.ground[1]+i.range(-.06,.06),r.ground[2]+i.range(-.04,.04));for(let t of e)a.push(...t),o.push(s.r,s.g,s.b)}}let l=new Ai;return l.setAttribute(`position`,new q(a,3)),l.setAttribute(`color`,new q(o,3)),l.computeVertexNormals(),l}async function Qu(e,t=`./`){let n=[...e.values()],r=Math.max(1,Math.ceil(n.length*4/8)),i=document.createElement(`canvas`);i.width=1024,i.height=128*r;let a=i.getContext(`2d`),o=new Map;await Promise.all(n.map(async(e,n)=>{o.set(e.id,n*4);let r=e=>{let t=n*4+e;return[t%8*128,Math.floor(t/8)*128]},i=null;e.sprite?.src&&(i=await $u(t+e.sprite.src).catch(()=>(console.warn(`[atlas] 讀不到`,e.sprite.src),null)));for(let t=0;t<4;t++){let[n,o]=r(t);if(i){let r=e.sprite.frames||4,s=i.width/r,c=Math.min(t,r-1),l=e.boss&&!e.sprite.src.includes(`bosses/`)?`#ff4a3a`:e.elite&&e.id.startsWith(`elite_`)?`#ffd34a`:null;l&&(a.save(),a.beginPath(),a.rect(n,o,128,128),a.clip(),a.shadowColor=l,a.shadowBlur=14),a.drawImage(i,c*s,0,s,i.height,n,o,128,128),l&&(a.drawImage(i,c*s,0,s,i.height,n,o,128,128),a.restore())}else ed(a,n,o,e,t)}}));let s=new Ea(i);return s.colorSpace=rn,s.magFilter=Ve,s.minFilter=Ue,{texture:s,index:o,cols:8,rows:r,canvas:i}}function $u(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e})}function ed(e,t,n,r,i){let a=t+64,o=n+128-6,s=r.color||`#8f8`,c=i===1?.92:1,l=i===1?1.06:1;e.save(),i===3&&(e.globalAlpha=.6),e.translate(a,o),e.scale(l,c),e.lineWidth=5,e.strokeStyle=`rgba(20,10,30,.85)`,e.fillStyle=s;let u=r.shape||`blob`;if(e.beginPath(),u===`bat`?(e.moveTo(-58,-70),e.lineTo(-20,-60),e.lineTo(-14,-82),e.lineTo(0,-64),e.lineTo(14,-82),e.lineTo(20,-60),e.lineTo(58,-70),e.lineTo(i===1?40:46,i===1?-30:-40),e.lineTo(20,-36),e.lineTo(0,-20),e.lineTo(-20,-36),e.lineTo(i===1?-40:-46,i===1?-30:-40),e.closePath()):u===`goblin`?(e.moveTo(-26,0),e.lineTo(-30,-60),e.lineTo(-58,-86),e.lineTo(-24,-84),e.lineTo(0,-110),e.lineTo(24,-84),e.lineTo(58,-86),e.lineTo(30,-60),e.lineTo(26,0),e.closePath()):u===`boar`?(e.moveTo(-56,0),e.lineTo(-60,-50),e.lineTo(-30,-78),e.lineTo(30,-78),e.lineTo(58,-54),e.lineTo(60,-20),e.lineTo(48,0),e.closePath()):u===`golem`?(e.moveTo(-50,0),e.lineTo(-60,-60),e.lineTo(-40,-112),e.lineTo(40,-112),e.lineTo(60,-60),e.lineTo(50,0),e.closePath()):u===`imp`?(e.moveTo(-34,-64),e.lineTo(-46,-100),e.lineTo(-20,-74),e.quadraticCurveTo(0,-82,20,-74),e.lineTo(46,-100),e.lineTo(34,-64),e.quadraticCurveTo(52,-30,30,0),e.lineTo(-30,0),e.quadraticCurveTo(-52,-30,-34,-64),e.closePath()):u===`treant`?(e.fillStyle=`#7a5a34`,e.moveTo(-30,0),e.lineTo(-26,-70),e.lineTo(-58,-92),e.lineTo(-48,-98),e.lineTo(-20,-82),e.lineTo(-16,-96),e.lineTo(16,-96),e.lineTo(20,-82),e.lineTo(48,-98),e.lineTo(58,-92),e.lineTo(26,-70),e.lineTo(30,0),e.closePath()):u===`mushroom`?(e.fillStyle=`#f2ead8`,e.moveTo(-20,0),e.lineTo(-16,-52),e.lineTo(16,-52),e.lineTo(20,0),e.closePath()):u===`treasure`?e.ellipse(0,-36,38,36,0,0,Math.PI*2):u===`king`?(e.ellipse(0,-48,60,48,0,Math.PI,0),e.lineTo(60,0),e.lineTo(-60,0),e.closePath()):(e.ellipse(0,-40,50,40,0,Math.PI,0),e.lineTo(50,0),e.lineTo(-50,0),e.closePath()),e.fill(),e.stroke(),u===`mushroom`){e.fillStyle=s,e.beginPath(),e.ellipse(0,-56,58,38,0,Math.PI,0),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,.85)`;for(let[t,n,r]of[[-26,-70,8],[6,-82,9],[30,-64,7]])e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}if(u===`treasure`&&(e.fillStyle=`#8a5a2a`,e.beginPath(),e.ellipse(34,-54,24,28,.3,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#ffe680`,e.beginPath(),e.arc(-34,-14,10,0,Math.PI*2),e.fill(),e.stroke()),u===`treant`){e.fillStyle=s,e.strokeStyle=`rgba(20,10,30,.85)`;for(let[t,n,r]of[[-30,-112,30],[30,-112,30],[0,-128,36]])e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.stroke()}if(e.fillStyle=`rgba(255,255,255,.28)`,e.beginPath(),e.ellipse(-18,u===`golem`?-86:-58,14,8,-.4,0,Math.PI*2),e.fill(),u===`king`||r.crown&&u!==`treant`){let t={king:0,golem:-24,goblin:-20,bat:10,imp:6,boar:8}[u]??0;e.fillStyle=`#ffd34a`,e.beginPath(),e.moveTo(-30,-90+t),e.lineTo(-30,-112+t),e.lineTo(-15,-98+t),e.lineTo(0,-118+t),e.lineTo(15,-98+t),e.lineTo(30,-112+t),e.lineTo(30,-90+t),e.closePath(),e.fill(),e.stroke()}u===`boar`&&(e.fillStyle=`#fff`,e.beginPath(),e.moveTo(44,-24),e.lineTo(62,-40),e.lineTo(50,-18),e.fill());let d={bat:-56,goblin:-70,boar:-56,golem:-84,king:-56,imp:-54,treant:-60,mushroom:-30,treasure:-40}[u]??-44,f=u===`golem`?18:15;if(i===2||i===3){e.strokeStyle=`#1a0a1a`,e.lineWidth=5;for(let t of[-1,1])e.beginPath(),e.moveTo(t*f-7,d-7),e.lineTo(t*f+7,d+7),e.moveTo(t*f+7,d-7),e.lineTo(t*f-7,d+7),e.stroke()}else{for(let t of[-1,1])e.fillStyle=u===`golem`?`#ffb84a`:`#fff`,e.beginPath(),e.arc(t*f,d,9,0,Math.PI*2),e.fill(),e.fillStyle=`#1a0a1a`,e.beginPath(),e.arc(t*f+2,d+1,5,0,Math.PI*2),e.fill();e.strokeStyle=`#1a0a1a`,e.lineWidth=4,e.beginPath(),e.moveTo(-f-8,d-14),e.lineTo(-f+8,d-10),e.moveTo(f+8,d-14),e.lineTo(f-8,d-10),e.stroke()}e.restore()}var td=`
attribute float aFrame; attribute float aFlash; attribute float aAlpha; attribute vec3 aTint;
uniform vec2 uGrid;
varying vec2 vUv; varying float vFlash; varying float vAlpha; varying float vDepth; varying vec3 vTint;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  float sx = length(instanceMatrix[0].xyz), sy = length(instanceMatrix[1].xyz);
  vec3 r = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));   // 只繞 Y 軸轉（圓柱看板），怪物不會往後倒
  vec3 wp = c + r * position.x * sx + vec3(0.0, position.y * sy, 0.0);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  float col = mod(aFrame, uGrid.x), row = floor(aFrame / uGrid.x);
  vUv = vec2((col + uv.x) / uGrid.x, 1.0 - (row + 1.0 - uv.y) / uGrid.y);
  vFlash = aFlash; vAlpha = aAlpha; vDepth = -mv.z; vTint = aTint;
}`,nd=`
uniform sampler2D uMap; uniform vec2 uTexel; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar;
varying vec2 vUv; varying float vFlash; varying float vAlpha; varying float vDepth; varying vec3 vTint;
void main(){
  vec4 t = texture2D(uMap, vUv);
  if (t.a < 0.4) discard;
  vec3 col = t.rgb * vTint;
  col = mix(col, vec3(1.0), vFlash);
  float fog = smoothstep(uFogNear, uFogFar, vDepth);
#ifdef SMOOTH
  // 貼近鏡頭的怪（另一批、由遠到近排序，最多 8 隻）：平滑半透明；輪廓用圖集本身的抗鋸齒邊（alpha 0.4～0.85 那圈）加強，不額外讀貼圖
  float edge = 1.0 - smoothstep(0.45, 0.9, t.a);
  float a = vAlpha + (1.0 - vAlpha) * edge * 0.75;
  gl_FragColor = vec4(mix(col, uFogColor, fog), clamp(a, 0.0, 1.0));
#else
  // 死亡淡出用網點遮罩（不需排序）
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (vAlpha < 0.999 && vAlpha < ign) discard;
  gl_FragColor = vec4(mix(col, uFogColor, fog), 1.0);
#endif
  #include <colorspace_fragment>
}`,rd=class{constructor(e,t,n,r,{smooth:i=!1}={}){this.smooth=i,this.capacity=n;let a=new Ra(1,1);a.translate(0,.5,0),this.aFrame=new ra(new Float32Array(n),1),this.aFlash=new ra(new Float32Array(n),1),this.aAlpha=new ra(new Float32Array(n).fill(1),1),this.aTint=new ra(new Float32Array(n*3).fill(1),3);for(let e of[this.aFrame,this.aFlash,this.aAlpha,this.aTint])e.setUsage(un);a.setAttribute(`aFrame`,this.aFrame),a.setAttribute(`aFlash`,this.aFlash),a.setAttribute(`aAlpha`,this.aAlpha),a.setAttribute(`aTint`,this.aTint),this.mat=new Xa({vertexShader:td,fragmentShader:nd,transparent:i,depthWrite:!i,defines:i?{SMOOTH:1}:{},uniforms:{uTexel:{value:new V(1/(t.texture.image?.width||1024),1/(t.texture.image?.height||1024))},uMap:{value:t.texture},uGrid:{value:new V(t.cols,t.rows)},uFogColor:{value:r.color},uFogNear:{value:r.near},uFogFar:{value:r.far}}}),this.mesh=new da(a,this.mat,n),this.mesh.instanceMatrix.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.count=0,i&&(this.mesh.renderOrder=4),e.add(this.mesh),this.m=new G,this.n=0}begin(){this.n=0}push(e,t,n,r,i,a,o=0,s=1,c=null){if(this.n>=this.capacity)return;let l=this.n++;this.m.makeScale(r,i,1),this.m.setPosition(e,t,n),this.mesh.setMatrixAt(l,this.m),this.aFrame.array[l]=a,this.aFlash.array[l]=o,this.aAlpha.array[l]=s;let u=this.aTint.array;u[l*3]=c?c[0]:1,u[l*3+1]=c?c[1]:1,u[l*3+2]=c?c[2]:1}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0;for(let e of[this.aFrame,this.aFlash,this.aAlpha,this.aTint])e.needsUpdate=!0}},id=`
attribute vec3 aColor; varying vec3 vColor; varying vec2 vUv; varying float vNear;
void main(){
  vec3 c = instanceMatrix[3].xyz; float s = length(instanceMatrix[0].xyz);
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (r * position.x + u * position.y) * s;
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.5) / 4.0, 0.12, 1.0);   // 離鏡頭 1.5～5.5m 逐漸變暗，避免近距離洗白
  vColor = aColor; vUv = uv;
}`,ad=`
uniform float uGain;
varying vec3 vColor; varying vec2 vUv; varying float vNear;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); float core = smoothstep(0.35, 0.0, d);
  gl_FragColor = vec4((vColor * a + mix(vColor, vec3(1.0), 0.6) * core * 0.8) * vNear * uGain, a);
}`,od=class{constructor(e,t){this.capacity=t;let n=new Ra(1,1);this.aColor=new ra(new Float32Array(t*3),3),this.aColor.setUsage(un),n.setAttribute(`aColor`,this.aColor),this.uGain={value:1};let r=new Xa({uniforms:{uGain:this.uGain},vertexShader:id,fragmentShader:ad,transparent:!0,depthWrite:!1,blending:2});this.mesh=new da(n,r,t),this.mesh.instanceMatrix.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=5,e.add(this.mesh),this.m=new G,this.n=0,this.c=new K}begin(){this.n=0}push(e,t,n,r,i){if(this.n>=this.capacity)return;let a=this.n++;this.m.makeScale(r,r,r),this.m.setPosition(e,t,n),this.mesh.setMatrixAt(a,this.m),this.c.set(i),this.aColor.array[a*3]=this.c.r,this.aColor.array[a*3+1]=this.c.g,this.aColor.array[a*3+2]=this.c.b}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aColor.needsUpdate=!0}},sd={spiritfire:0,lightning:1,windblade:2,ice:3,meteor:4,rift:5,impact:6,booger:7,enemyshot:8,seal:9,holy:10,lance:11},cd=`
attribute vec4 aData; attribute vec2 aSize; attribute float aAlpha;
uniform vec2 uGrid; varying vec2 vUv; varying float vA; varying float vNear;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float cs = cos(aData.y), sn = sin(aData.y);
  vec2 p = vec2(position.x * aSize.x, position.y * aSize.y);
  p = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
  vec4 mv = viewMatrix * vec4(c + r * p.x + u * p.y, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.2) / 3.5, 0.15, 1.0);
  float cell = aData.x; vec2 cr = vec2(mod(cell, uGrid.x), floor(cell / uGrid.x));
  vUv = (cr + vec2(uv.x, 1.0 - uv.y)) / uGrid; vUv.y = 1.0 - vUv.y; vA = aAlpha;
}`,ld=`
uniform sampler2D uMap; uniform float uGain; varying vec2 vUv; varying float vA; varying float vNear;
void main(){ vec4 t = texture2D(uMap, vUv); float a = t.a * vA * vNear * uGain; if (a < 0.01) discard; gl_FragColor = vec4(t.rgb * a, a); }`,ud=class{constructor(e,t=256,n=`./`){this.capacity=t,this.ready=!1,this.fading=[];let r=new Ra(1,1);this.aData=new ra(new Float32Array(t*4),4).setUsage(un),this.aSize=new ra(new Float32Array(t*2),2).setUsage(un),this.aAlpha=new ra(new Float32Array(t),1).setUsage(un),r.setAttribute(`aData`,this.aData),r.setAttribute(`aSize`,this.aSize),r.setAttribute(`aAlpha`,this.aAlpha),this.uGain={value:1},this.mat=new Xa({uniforms:{uMap:{value:null},uGrid:{value:new V(4,3)},uGain:this.uGain},vertexShader:cd,fragmentShader:ld,transparent:!0,depthWrite:!1,blending:2}),this.mesh=new da(r,this.mat,t),this.mesh.instanceMatrix.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=6,this.mesh.visible=!1,e.add(this.mesh),this.m=new G,this.n=0,new Oo().load(n+`assets/fx/fx.png`,e=>{e.colorSpace=rn,this.mat.uniforms.uMap.value=e,this.ready=!0,this.mesh.visible=!0},void 0,()=>console.warn(`[fx] 讀不到 assets/fx/fx.png，用程式光點`))}begin(){this.n=0}push(e,t,n,r,i,a,o=0,s=1){if(!this.ready||this.n>=this.capacity)return;let c=this.n++;this.m.makeTranslation(e,t,n),this.mesh.setMatrixAt(c,this.m),this.aData.array[c*4]=a,this.aData.array[c*4+1]=o,this.aSize.array[c*2]=r,this.aSize.array[c*2+1]=i,this.aAlpha.array[c]=s}flash(e,t,n,r,i=sd.impact,a=.35){this.ready&&this.fading.length<64&&this.fading.push({x:e,y:t,z:n,size:r,cell:i,life:a,t:0,rot:Math.random()*6.28})}end(e=0){for(let t=this.fading.length-1;t>=0;t--){let n=this.fading[t];n.t+=e;let r=n.t/n.life;if(r>=1){this.fading.splice(t,1);continue}let i=n.size*(.6+.6*r);this.push(n.x,n.y,n.z,i,i,n.cell,n.rot,1-r*r)}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aData.needsUpdate=this.aSize.needsUpdate=this.aAlpha.needsUpdate=!0}},dd=`
attribute vec3 aColor; attribute float aSize; attribute float aLife;
varying vec3 vColor; varying float vLife;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * (300.0 / -mv.z) * step(0.0, aLife);
  vColor = aColor; vLife = aLife;
}`,fd=`
varying vec3 vColor; varying float vLife;
void main(){
  if (vLife <= 0.0) discard;
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d) * clamp(vLife * 2.5, 0.0, 1.0);
  gl_FragColor = vec4(vColor * a, a);
}`,pd=class{constructor(e,t=500){this.cap=t,this.next=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.grav=new Float32Array(t);let n=new Ai;this.aPos=new gi(this.pos,3).setUsage(un),this.aCol=new gi(this.col,3).setUsage(un),this.aSize=new gi(this.size,1).setUsage(un),this.aLife=new gi(this.life,1).setUsage(un),n.setAttribute(`position`,this.aPos),n.setAttribute(`aColor`,this.aCol),n.setAttribute(`aSize`,this.aSize),n.setAttribute(`aLife`,this.aLife),this.points=new Ca(n,new Xa({vertexShader:dd,fragmentShader:fd,transparent:!0,depthWrite:!1,blending:2})),this.points.frustumCulled=!1,this.points.renderOrder=6,e.add(this.points),this.c=new K}burst(e,t,n,r,i=12,a=6,o=.6,s=.5,c=6){this.c.set(r);for(let r=0;r<i;r++){let r=this.next;this.next=(this.next+1)%this.cap;let i=Math.random()*Math.PI*2,l=Math.random()*2-1,u=a*(.4+Math.random()*.6),d=Math.sqrt(1-l*l);this.pos[r*3]=e,this.pos[r*3+1]=t,this.pos[r*3+2]=n,this.vel[r*3]=Math.cos(i)*d*u,this.vel[r*3+1]=Math.abs(l)*u+1,this.vel[r*3+2]=Math.sin(i)*d*u,this.col[r*3]=this.c.r,this.col[r*3+1]=this.c.g,this.col[r*3+2]=this.c.b,this.size[r]=s*(.6+Math.random()*.8),this.life[r]=o*(.6+Math.random()*.6),this.grav[r]=c}}update(e){for(let t=0;t<this.cap;t++)this.life[t]<=0||(this.life[t]-=e,this.vel[t*3+1]-=this.grav[t]*e,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.pos[t*3+1]<.05&&(this.pos[t*3+1]=.05,this.vel[t*3+1]*=-.3));this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=this.aLife.needsUpdate=!0}get alive(){let e=0;for(let t=0;t<this.cap;t++)this.life[t]>0&&e++;return e}},md=class{constructor(e,t,n){this.items=Array.from({length:t},()=>{let t=n();return t.visible=!1,e.add(t),{m:t,t:0,life:0,upd:null}}),this.i=0}take(e,t){let n=this.items[this.i];return this.i=(this.i+1)%this.items.length,n.t=0,n.life=e,n.upd=t,n.m.visible=!0,n.m}update(e){for(let t of this.items){if(!t.m.visible)continue;t.t+=e;let n=Math.min(1,t.t/t.life);t.upd?.(t.m,n,e,t),n>=1&&(t.m.visible=!1)}}},hd=class{constructor(e,t,n,{flat:r=!1,renderOrder:i=5}={}){r&&t.rotateX(-Math.PI/2),this.mesh=new da(t,new Hi({color:0xffffff,transparent:!0,blending:2,depthWrite:!1,side:2}),n),this.mesh.instanceMatrix.setUsage(un),this.mesh.setColorAt(0,new K),this.mesh.instanceColor.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i,this.mesh.count=0,e.add(this.mesh),this.cap=n,this.items=[],this.next=0,this.gain=1,this.m4=new G,this.q=new Nn,this.v=new H,this.sv=new H,this.c=new K}take(e,t,n,r,i,a){let o;return this.items.length<this.cap?(o={},this.items.push(o)):(o=this.items[this.next],this.next=(this.next+1)%this.cap),Object.assign(o,{t:0,life:e,x:t,y:n,z:r,s:1,sy:null,a:1,rot:0,color:new K(i),upd:a}),o}update(e){let t=0;for(let n=this.items.length-1;n>=0;n--){let r=this.items[n];r.t+=e;let i=Math.min(1,r.t/r.life);i>=1?(this.items[n]=this.items[this.items.length-1],this.items.pop(),this.next>=this.items.length&&(this.next=0)):(r.upd?.(r,i),this.q.setFromAxisAngle(this.v.set(0,1,0),r.rot),this.m4.compose(this.v.set(r.x,r.y,r.z),this.q,this.sv.set(r.s,r.sy??r.s,r.s)),this.mesh.setMatrixAt(t,this.m4),this.mesh.setColorAt(t,this.c.copy(r.color).multiplyScalar(Math.max(0,r.a)*this.gain)),t++)}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},gd=class{constructor(e,t=420){this.max=t,this.bolts=[],this.pos=new Float32Array(t*2*2*6*3),this.col=new Float32Array(this.pos.length);let n=new Ai;this.aPos=new gi(this.pos,3).setUsage(un),this.aCol=new gi(this.col,3).setUsage(un),n.setAttribute(`position`,this.aPos),n.setAttribute(`color`,this.aCol),this.mesh=new J(n,new Hi({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,e.add(this.mesh)}add(e,t,n){this.bolts.push({pts:e,life:t,t:0,small:n}),this.bolts.length>40&&this.bolts.shift()}update(e){let t=0,n=(e,n,r,i,a,o,s)=>{if(t+18>this.pos.length)return;let c=[e.x-r,e.y,e.z-i,e.x+r,e.y,e.z+i,n.x+r,n.y,n.z+i,e.x-r,e.y,e.z-i,n.x+r,n.y,n.z+i,n.x-r,n.y,n.z-i];for(let e=0;e<18;e++)this.pos[t+e]=c[e];for(let e=0;e<18;e+=3)this.col[t+e]=a,this.col[t+e+1]=o,this.col[t+e+2]=s;t+=18};for(let t=this.bolts.length-1;t>=0;t--){let r=this.bolts[t];if(r.t+=e,r.t>=r.life){this.bolts.splice(t,1);continue}let i=(1-r.t/r.life)*(r.small?.7:1)*(this.gain??1);for(let e=0;e+1<r.pts.length;e++){let t=r.pts[e],a=r.pts[e+1];for(let[e,o,s,c]of[[r.small?.16:.34,.12*i,.2*i,.5*i],[r.small?.035:.07,.9*i,.95*i,i]])n(t,a,e,0,o,s,c),n(t,a,0,e,o,s,c)}}for(let e=t;e<this.pos.length&&this.pos[e]!==0;e++)this.pos[e]=0;this.mesh.geometry.setDrawRange(0,t/3),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.mesh.visible=t>0}};function _d(e,t,n){let r=n.bx-n.ax,i=n.bz-n.az,a=r*r+i*i||1,o=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.az)*i)/a));return Math.hypot(e-(n.ax+r*o),t-(n.az+i*o))}var vd=(e,t=1)=>new Hi({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,side:2}),yd=class{constructor(e){this.scene=e,this.particles=new pd(e,500),this.rings=new hd(e,new za(.8,1,40),64,{flat:!0}),this.discs=new hd(e,new ja(1,32),48,{flat:!0,renderOrder:4}),this.balls=new hd(e,new Ia(1,1),24),this.bolts=new gd(e),this.walls=new md(e,4,()=>{let e=new da(new Aa(1,1,1),new Qa({color:0xbfefff,emissive:2783904,emissiveIntensity:.6,transparent:!0,opacity:.55,depthWrite:!1,flatShading:!0}),24);return e.renderOrder=5,e}),this.rifts=new md(e,10,()=>{let e=new J(new Ai,vd(0xd8b4ff,1));return e.frustumCulled=!1,e}),this.meteorRock=new md(e,2,()=>new J(new Fa(3,0),new Qa({color:3811874,emissive:0xff4a10,emissiveIntensity:.8,flatShading:!0}))),this.tmp=new Dr}setIntensity(e){this.balls.gain=e,this.bolts.gain=e}update(e,t){this.particles.update(e);for(let t of[this.rings,this.discs,this.balls,this.bolts,this.walls,this.rifts,this.meteorRock])t.update(e);if(t)for(let e of this.walls.items){if(!e.m.visible||!e.seg)continue;let n=_d(t.x,t.z,e.seg);e.m.material.opacity*=Math.max(.18,Math.min(1,(n-.8)/3.5))}}explode(e,t,n,r,i=0xffa040,a=99){let o=Math.max(.25,Math.min(1,(a-2)/10));this.balls.take(.35,e,Math.min(t,r*.4),n,i,(e,t)=>{e.s=r*(.25+t*.45)*o,e.a=(1-t)*.55*o}),this.ring(e,n,r,i),this.particles.burst(e,t,n,i,Math.min(30,8+r*3),4+r*1.5,.7,.9)}holyRing(e,t,n,r=.4){let i=this.balls.gain??1;this.rings.take(r,e,.08,t,0xffe9a0,(e,t)=>{e.s=n*(.6+.45*t),e.a=.3*i*(1-t)*(1-t)})}ring(e,t,n,r=0xffffff,i=.5){this.rings.take(i,e,.08,t,r,(e,t)=>{e.s=.5+t*n*1.1,e.a=1-t})}lightning(e,t=!1){for(let n of e){let e={x:n.x+(Math.random()-.5)*4,y:t?12:30,z:n.z+(Math.random()-.5)*4},r=t?9:14,i=[],a=t?2:2.8;for(let t=0;t<=r;t++){let o=t/r;i.push({x:e.x+(n.x-e.x)*o+(t&&t<r?(Math.random()-.5)*a:0),y:e.y*(1-o),z:e.z+(n.z-e.z)*o+(t&&t<r?(Math.random()-.5)*a:0)})}this.bolts.add(i,t?.22:.32,t);let o=t?2:7;for(let e=0;e<o;e++){let e=i[2+Math.floor(Math.random()*(r-4))],n=Math.random()*6.283,a=t?3:4+Math.random()*5,o=[e];for(let t=1;t<=4;t++){let r=t/4;o.push({x:e.x+Math.cos(n)*a*r+(Math.random()-.5)*1.2,y:Math.max(.2,e.y-a*.9*r),z:e.z+Math.sin(n)*a*r+(Math.random()-.5)*1.2})}this.bolts.add(o,.18,!0)}if(!t)for(let e=0;e<5;e++){let e=Math.random()*6.283,t=1.5+Math.random()*2;this.bolts.add([{x:n.x,y:.3,z:n.z},{x:n.x+Math.cos(e)*t*.5+(Math.random()-.5),y:.4+Math.random()*.8,z:n.z+Math.sin(e)*t*.5+(Math.random()-.5)},{x:n.x+Math.cos(e)*t,y:.15,z:n.z+Math.sin(e)*t}],.14,!0)}this.particles.burst(n.x,.5,n.z,0xcfe3ff,t?6:14,7,.5,.6),this.ring(n.x,n.z,t?1.5:2.5,0xcfe3ff,.35)}}hazard(e,t,n,r){this.rings.take(r,e,.09,t,0xff3030,(e,t)=>{e.s=n,e.a=.55+.35*Math.abs(Math.sin(t*10))}),this.rings.take(r,e,.095,t,0xffffff,e=>{e.s=n*1.04,e.a=.5}),this.discs.take(r,e,.065,t,0xff3a20,e=>{e.s=n,e.a=.16}),this.discs.take(r,e,.07,t,0xff2020,(e,t)=>{e.s=n*t,e.a=.18+.2*t})}fireZone(e,t,n,r){this.discs.take(r,e,.06,t,0xff5a1a,(r,i)=>{r.s=n,r.a=(.35+.1*Math.sin(r.t*9))*Math.min(1,(1-i)*8),Math.random()<.5&&this.particles.burst(e+(Math.random()-.5)*n*1.6,.3,t+(Math.random()-.5)*n*1.6,0xff7a2a,1,1.2,1,.8,-2)}),this.rings.take(r,e,.08,t,0xff3a10,(e,t)=>{e.s=n,e.a=.7*Math.min(1,(1-t)*8)})}defendZone(e){let{x:t,z:n,r,id:i}=e,a=()=>e.alive&&e.id===i&&!e.done;this.rings.take(e.life,t,.1,n,0xffd36b,i=>{i.s=r,i.a=a()?e.inside?.95:.5+.4*Math.abs(Math.sin(i.t*4)):0,a()&&Math.random()<.5&&this.particles.burst(t+(Math.random()-.5)*1.2,.5,n+(Math.random()-.5)*1.2,0xffe08a,1,1.5,1.6,.6,-4)}),this.discs.take(e.life,t,.06,n,0xffd36b,t=>{t.s=r*Math.min(1,(e.prog||0)/(e.need||1)),t.a=a()?.22:0})}classZone(e){let{x:t,z:n,r,id:i,kind:a}=e,o=()=>e.alive!==!1&&e.id===i&&!e.fired&&e.t<e.life;if(a===`mine`)this.discs.take(e.life,t,.07,n,2050568,e=>{e.s=.55+.08*Math.sin(e.t*6),e.a=o()?.85:0}),this.rings.take(e.life,t,.08,n,0xe8ff9a,e=>{e.s=r,e.a=o()?.45+.3*Math.abs(Math.sin(e.t*3)):0});else if(a===`pool`)this.rings.take(e.life,t,.075,n,2768138,e=>{e.s=r,e.a=o()?.7:0}),this.discs.take(e.life,t,.06,n,8011711,(e,i)=>{e.s=r,e.a=o()?.3*Math.min(1,(1-i)*6):0,o()&&Math.random()<.3&&this.particles.burst(t+(Math.random()-.5)*r*1.5,.2,n+(Math.random()-.5)*r*1.5,0x9be15d,1,.8,.9,.6,-1.5)});else if(a===`rain`)this.rings.take(e.life,t,.09,n,8384767,(e,t)=>{e.s=r,e.a=o()?.6*Math.min(1,(1-t)*6):0}),this.discs.take(e.life,t,.06,n,8384767,(e,i)=>{if(e.s=r,e.a=o()?.12:0,o())for(let e=0;e<2;e++){let e=Math.random()*6.283,i=Math.sqrt(Math.random())*r;this.particles.burst(t+Math.cos(e)*i,6,n+Math.sin(e)*i,8384767,1,.5,.35,.35,40)}});else if(a===`sanctum`){let r=t=>{e.follow&&o()&&(t.x=e.x,t.z=e.z)};this.rings.take(e.life,t,.09,n,0xffe9a0,(t,n)=>{r(t),t.s=e.r,t.a=o()?.55*Math.min(1,(1-n)*6):0}),this.discs.take(e.life,t,.06,n,0xfff3b0,(t,n)=>{r(t),t.s=e.r,t.a=o()?.16:0,o()&&Math.random()<.25&&this.particles.burst(t.x+(Math.random()-.5)*e.r*1.4,.2,t.z+(Math.random()-.5)*e.r*1.4,0xfff3b0,1,.6,1,.5,-2)})}else a===`rift_linger`&&this.rift(e.points,e.life,.45)}nova(e,t,n,r=0xbfe8ff){this.ring(e,t,n,r,.45),this.discs.take(.3,e,.06,t,r,(e,t)=>{e.s=n*(.4+.6*t),e.a=.35*(1-t)})}iceWall(e,t,n,r,i){let a=Math.cos(r),o=Math.sin(r),s=this.walls.take(i,(e,t,n)=>{let r=Math.min(1,t*i/.25),a=t>.9?(1-t)/.1:1;e.scale.set(1,r*a,1),e.material.opacity=.42*a*(this.wallGain??1)}),c=Math.min(24,Math.round(n)),l=Math.cos(r),u=Math.sin(r);for(let e=0;e<c;e++){let t=(e-(c-1)/2)*(n/c),i=.9+Math.random()*.4;this.tmp.position.set(t*l,i/2,t*u),this.tmp.scale.set(n/c*1.05,i,.9),this.tmp.rotation.set(0,-r,(Math.random()-.5)*.15),this.tmp.updateMatrix(),s.setMatrixAt(e,this.tmp.matrix)}s.count=c,s.instanceMatrix.needsUpdate=!0,s.position.set(e,0,t);let d=this.walls.items.find(e=>e.m===s);d&&(d.seg={ax:e-a*n/2,az:t-o*n/2,bx:e+a*n/2,bz:t+o*n/2}),this.particles.burst(e,.5,t,0xdff8ff,24,7,.9,.8)}rift(e,t=.6,n=.7){let r=this.rifts.take(t,(e,r)=>{e.material.opacity=n*(t>1?(.7+.3*Math.sin(r*t*8))*Math.min(1,(1-r)*6):1-r*r)}),i=[],a=.5;for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],o=r.x-n.x,s=r.z-n.z,c=Math.hypot(o,s)||1,l=-s/c*a,u=o/c*a;i.push(n.x+l,.12,n.z+u,n.x-l,.12,n.z-u,r.x+l,.12,r.z+u,r.x+l,.12,r.z+u,n.x-l,.12,n.z-u,r.x-l,.12,r.z-u),i.push(n.x,0,n.z,r.x,0,r.z,n.x,1.2,n.z,n.x,1.2,n.z,r.x,0,r.z,r.x,1.2,r.z)}r.geometry.setAttribute(`position`,new q(i,3)),r.geometry.computeBoundingSphere();for(let t of e)this.particles.burst(t.x,1.2,t.z,0xd8b4ff,2,4,.5,.6)}meteorWarn(e,t,n,r){this.rings.take(r,e,.1,t,0xbfe6ff,(e,t)=>{e.s=n*(1.15-t*.15),e.a=(.3+.5*Math.abs(Math.sin(t*14)))*t}),this.meteorRock.take(r,(n,r)=>{n.position.set(e+12*(1-r),40*(1-r)+1,t-10*(1-r)),n.rotation.x+=.1,n.rotation.z+=.07}).position.set(e+12,40,t-10)}},bd=(e,t={})=>new Qa({color:e,flatShading:!0,...t}),xd=[[0,`營火與艾德的帳篷`],[1,`倖存村民的帳篷`],[2,`商人的馬車`],[3,`練習用的稻草人`],[4,`瞭望台`],[5,`晾著的旗幟`],[7,`第二堆營火`],[9,`鐵匠的鐵砧`],[12,`整排燈籠`]];function Sd(e,t=1){let n=new Or,r=new J(new Na(1.8*t,2.4*t,4),bd(e));r.position.y=1.2*t,r.rotation.y=Math.PI/4,n.add(r);let i=new J(new Ra(.8*t,1.2*t),bd(1708556,{side:2}));return i.position.set(0,.6*t,1.29*t),n.add(i),n}function Cd(){let e=new Or,t=bd(2303562),n=bd(1447982),r=bd(0xb0283a),i=bd(0xe8bf98),a=bd(0xeeeeee),o=new J(new Ma(.3,.46,.95,7),t);o.position.y=.48,e.add(o);let s=new J(new Ma(.34,.42,.75,7),n);s.position.y=1.3,s.rotation.x=.12,e.add(s);let c=new J(new Ma(.43,.43,.1,8),r);c.position.y=.98,e.add(c);let l=new J(new Va(.24,.07,4,8),r);l.position.set(0,1.66,.04),l.rotation.x=Math.PI/2,e.add(l);let u=new J(new Aa(.14,.5,.04),r);u.position.set(-.2,1.42,-.28),u.rotation.set(.5,0,.35),e.add(u);for(let t of[-1,1]){let r=new J(new Ma(.09,.12,.62,5),n);r.position.set(t*.42,1.28,.08),r.rotation.z=t*.35,e.add(r)}let d=new J(new Ba(.24,8,6),i);d.position.y=1.9,e.add(d);let f=new J(new Ma(.25,.25,.07,9),r);f.position.y=1.98,e.add(f);let p=new J(new Aa(.3,.05,.05),a);p.position.set(0,1.93,.21),e.add(p);let m=new J(new Na(.17,.62,6),a);m.position.set(0,1.56,.17),m.rotation.x=Math.PI+.1,e.add(m);let h=new J(new Fa(.12,0),a);h.position.set(0,2.18,-.06),e.add(h);let g=new J(new Aa(.07,1.05,.07),bd(1118481));g.position.set(.05,1.45,-.34),g.rotation.z=.7,e.add(g);let _=new J(new Aa(.06,.26,.06),r);_.position.set(-.33,1.84,-.34),_.rotation.z=.7,e.add(_);let v=new J(new Ma(.035,.04,1.55,5),bd(9083466));v.position.set(.58,.78,.14),v.rotation.z=-.06,e.add(v);for(let t of[.45,.85,1.25]){let n=new J(new Ma(.05,.05,.04,5),bd(6978100));n.position.set(.58+(t-.78)*.06,t,.14),e.add(n)}let y=new J(new Ia(.13,0),new Hi({color:0x9fe6ff}));y.position.set(-.62,1.55,.2),e.add(y);let b=new Wo(0x9fe6ff,1.2,6);return b.position.copy(y.position),e.add(b),e.userData.orb=y,e.userData.head=d,e.userData.hat=h,e}function wd(e,t=0){let n=new Or;e.add(n);let r=new pd(e,260),i=[],a=(e,t)=>{let r=new Or;for(let e=0;e<4;e++){let t=new J(new Ma(.09,.09,1.1,5),bd(4861466));t.rotation.z=Math.PI/2,t.rotation.y=e*Math.PI/4,t.position.y=.1,r.add(t)}for(let e=0;e<8;e++){let t=new J(new Fa(.18,0),bd(6974064)),n=e/8*Math.PI*2;t.position.set(Math.cos(n)*.75,.08,Math.sin(n)*.75),r.add(t)}let a=new J(new Na(.42,1.1,6),new Hi({color:0xffa040,transparent:!0,opacity:.85,blending:2,depthWrite:!1}));a.position.y=.6,r.add(a);let o=new Wo(0xff9a4a,2.4,14);o.position.y=1.2,r.add(o),r.position.set(e,0,t),n.add(r),i.push({x:e,z:t,flame:a,light:o})};a(0,0);let o=e=>t>=e,s=null,c=e=>{s={x:e.x,z:e.z}},l=Cd();l.position.set(-1,0,2.6),l.rotation.y=.75,n.add(l);let u=Sd(9071178);if(u.position.set(-3.6,0,-3.4),u.rotation.y=.5,n.add(u),o(1)){let e=Sd(6978138,.9);e.position.set(-7.2,0,-1.2),e.rotation.y=.9,c(e.position),n.add(e)}if(o(2)){let e=new Or,t=new J(new Aa(2.2,.9,1.3),bd(9067050));t.position.y=.95,e.add(t);let r=new J(new Ma(.75,.75,2.2,8,1,!1,0,Math.PI),bd(0xe8d8b0,{side:2}));r.rotation.z=Math.PI/2,r.position.y=1.4,e.add(r);for(let[t,n]of[[-.8,.7],[.8,.7],[-.8,-.7],[.8,-.7]]){let r=new J(new Ma(.42,.42,.1,10),bd(3811866));r.rotation.x=Math.PI/2,r.position.set(t,.42,n),e.add(r)}e.position.set(-9,0,.6),e.rotation.y=.7,c(e.position),n.add(e)}if(o(3)){let e=new Or,t=new J(new Ma(.06,.06,1.8,5),bd(6965802));t.position.y=.9,e.add(t);let r=new J(new Ma(.05,.05,1.4,5),bd(6965802));r.rotation.z=Math.PI/2,r.position.y=1.4,e.add(r);let i=new J(new Ba(.3,6,5),bd(0xd8b860));i.position.y=1.85,e.add(i),e.position.set(-5.6,0,3),n.add(e),c(e.position)}if(o(4)){let e=new Or;for(let[t,n]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]]){let r=new J(new Ma(.08,.1,4.2,5),bd(5913122));r.position.set(t,2.1,n),e.add(r)}let t=new J(new Aa(1.8,.15,1.8),bd(6965802));t.position.y=4.2,e.add(t);let r=new J(new Na(1.4,1,4),bd(8010282));r.position.y=5.2,r.rotation.y=Math.PI/4,e.add(r),e.position.set(-9.5,0,-6.5),n.add(e),c(e.position)}let d=null;if(o(5)){let e=new J(new Ma(.05,.05,3.4,5),bd(9079434));e.position.set(-1.2,1.7,-5.4),n.add(e),d=new J(new Ra(1.2,.7,6,1),bd(0xc83a3a,{side:2})),d.position.set(-.6,3,-5.4),n.add(d),c(e.position)}if(o(7)&&(a(-6,-6.5),c({x:-6,z:-6.5})),o(9)){let e=new J(new Aa(.9,.5,.45),bd(3816004));e.position.set(-3.4,.5,1.2),n.add(e),c(e.position)}if(o(12))for(let e=0;e<8;e++){let t=e/8*Math.PI*2,r=new J(new La(.16,0),new Hi({color:0xffd36b}));r.position.set(Math.cos(t)*8,2.2,Math.sin(t)*8),n.add(r)}let f=null,p=null;s&&(f=new J(new za(1.4,1.8,32),new Hi({color:0xffd36b,transparent:!0,opacity:.8,blending:2,depthWrite:!1,side:2})),f.rotation.x=-Math.PI/2,f.position.set(s.x,.05,s.z),n.add(f),p=new Wo(0xffd36b,2,7),p.position.set(s.x,2.5,s.z),n.add(p));let m=0;return{ed:l,fires:i,unlocked:xd.filter(([e])=>t>=e).map(([,e])=>e),update(e,t=1/60){for(let t of i){let n=1+Math.sin(e*11+t.x)*.12+Math.sin(e*23)*.06;t.flame.scale.set(n,1+Math.sin(e*9+t.z)*.2,n),t.light.intensity=2.1+Math.sin(e*13+t.x)*.4}for(m+=t;m>.05;){m-=.05;let e=i[Math.floor(Math.random()*i.length)];r.burst(e.x+(Math.random()-.5)*.6,.6,e.z+(Math.random()-.5)*.6,Math.random()<.5?0xffb050:0xff7020,1,.8,1.6,.45,-1.5)}if(f){let t=.6+.4*Math.sin(e*3);f.material.opacity=.5+.4*t,f.scale.setScalar(1+.08*t),p.intensity=1.2+t*1.5,Math.random()<.4&&r.burst(s.x+(Math.random()-.5)*2,.3,s.z+(Math.random()-.5)*2,0xffe08a,1,.6,1.8,.4,-2.2)}if(r.update(t),l.position.y=Math.sin(e*1.6)*.02,l.userData.orb.scale.setScalar(1+Math.sin(e*3)*.15),l.userData.orb.position.y=1.55+Math.sin(e*2.2)*.08,l.userData.orb.rotation.y=e*2,l.userData.head.rotation.x=Math.max(0,Math.sin(e*.7))*.15,d){let t=d.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n);t.setZ(n,Math.sin(e*4+r*4)*.08*(r+.6))}t.needsUpdate=!0}}}}var Z={rune:0,runeInner:1,star:2,flare:3,shock:4,slash:5,burst:6,glyphs:7,angel:8,booger:9,feather:10,beam:11},Td=128,Ed=4,Dd=3;function Od(){let e=document.createElement(`canvas`);e.width=512,e.height=384;let t=e.getContext(`2d`),n=(e,n)=>{t.save(),t.translate(e%Ed*Td+Td/2,Math.floor(e/Ed)*Td+Td/2),t.strokeStyle=t.fillStyle=`#fff`,t.shadowColor=`#fff`,n(t,Td/2),t.restore()},r=(e,n)=>{t.lineWidth=n,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke()},i=(e,n,r=1,i=-Math.PI/2)=>{t.beginPath();for(let a=0;a<=e;a++){let o=i+a*r%e/e*Math.PI*2;a?t.lineTo(Math.cos(o)*n,Math.sin(o)*n):t.moveTo(Math.cos(o)*n,Math.sin(o)*n)}t.stroke()},a=7,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=e=>{t.beginPath();let n=2+Math.floor(o()*3);for(let r=0;r<n;r++){let n=(o()-.5)*e,r=(o()-.5)*e,i=(o()-.5)*e,a=(o()-.5)*e;t.moveTo(n,r),t.lineTo(i,a)}t.stroke()},c=(e,n,r,i)=>{t.lineWidth=i;for(let i=0;i<n;i++){let a=i/n*Math.PI*2;t.save(),t.rotate(a),t.translate(0,-e),s(r),t.restore()}};return n(0,(e,t)=>{e.shadowBlur=4,r(t-3,3),r(t-17,1.6),c(t-10,22,7,1.6),r(t-24,1.2),i(6,t-24,2),i(6,t-24,2,Math.PI/2),r(t*.22,1.6)}),n(1,(e,t)=>{e.shadowBlur=4,r(t-4,2.4),i(8,t-4,3),r(t*.45,1.6);for(let n=0;n<8;n++){let r=n/8*Math.PI*2;e.beginPath(),e.arc(Math.cos(r)*(t-4),Math.sin(r)*(t-4),4,0,Math.PI*2),e.fill()}}),n(2,(e,t)=>{let n=(t,n)=>{e.beginPath(),e.moveTo(0,-t),e.lineTo(n,0),e.lineTo(0,t),e.lineTo(-n,0),e.closePath(),e.fill()};e.shadowBlur=10,n(t-2,9),e.rotate(Math.PI/2),n(t-2,9),e.rotate(Math.PI/4),n(t*.55,4),e.rotate(Math.PI/2),n(t*.55,4);let r=e.createRadialGradient(0,0,0,0,0,t*.4);r.addColorStop(0,`#fff`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.beginPath(),e.arc(0,0,t*.4,0,Math.PI*2),e.fill()}),n(3,(e,t)=>{let n=e.createRadialGradient(0,0,0,0,0,t);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(-t,-t,t*2,t*2),e.globalAlpha=.7,e.fillStyle=`#fff`,e.fillRect(-t,-1.5,t*2,3),e.fillRect(-1.5,-t,3,t*2)}),n(4,(e,t)=>{let n=e.createRadialGradient(0,0,t*.55,0,0,t-2);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.85,`rgba(255,255,255,.7)`),n.addColorStop(.95,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(-t,-t,t*2,t*2)}),n(5,(e,t)=>{e.shadowBlur=8,e.beginPath(),e.arc(0,8,t-6,Math.PI*1.1,Math.PI*1.9),e.arc(0,26,t-10,Math.PI*1.85,Math.PI*1.15,!0),e.closePath(),e.fill()}),n(6,(e,t)=>{e.shadowBlur=6,e.beginPath();for(let n=0;n<=36;n++){let r=n/36*Math.PI*2,i=n%2?t*(.35+o()*.12):t*(.7+o()*.28);n?e.lineTo(Math.cos(r)*i,Math.sin(r)*i):e.moveTo(Math.cos(r)*i,Math.sin(r)*i)}e.closePath(),e.fill()}),n(7,(e,t)=>{e.shadowBlur=3,c(t-12,16,12,2.2),r(t-2,1.2)}),n(8,(e,t)=>{e.shadowBlur=10,e.lineWidth=3,e.beginPath(),e.ellipse(0,-t*.78,t*.2,t*.06,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-t*.56,t*.1,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(-t*.1,-t*.44),e.lineTo(t*.1,-t*.44),e.lineTo(t*.26,t*.9),e.lineTo(-t*.26,t*.9),e.closePath(),e.globalAlpha=.85,e.fill();for(let n of[-1,1])for(let r=0;r<6;r++){let i=-.6-r*.16,a=t*(1-r*.08);e.globalAlpha=.9-r*.08,e.beginPath(),e.save(),e.translate(n*t*.08,-t*.36),e.rotate(n*(Math.PI/2+i)),e.ellipse(0,-a/2,t*.07,a/2,0,0,Math.PI*2),e.fill(),e.restore()}e.globalAlpha=1}),n(9,(e,t)=>{e.shadowBlur=0,e.fillStyle=`#7fd43a`,e.beginPath();for(let n=0;n<=14;n++){let r=n/14*Math.PI*2,i=t*(.72+.12*Math.sin(n*2.7)+.06*Math.cos(n*5.1));n?e.lineTo(Math.cos(r)*i,Math.sin(r)*i*.9):e.moveTo(Math.cos(r)*i,Math.sin(r)*i*.9)}e.closePath(),e.fill(),e.lineWidth=5,e.strokeStyle=`#3e7a16`,e.stroke(),e.fillStyle=`#b8f070`,e.beginPath(),e.ellipse(-t*.25,-t*.3,t*.18,t*.1,-.5,0,Math.PI*2),e.fill(),e.fillStyle=`#1d2a10`,e.beginPath(),e.arc(-t*.18,t*.02,t*.07,0,Math.PI*2),e.arc(t*.22,t*.02,t*.07,0,Math.PI*2),e.fill(),e.lineWidth=4,e.strokeStyle=`#1d2a10`,e.beginPath(),e.arc(0,t*.15,t*.22,.2,Math.PI-.2),e.stroke()}),n(10,(e,t)=>{e.shadowBlur=6,e.rotate(.5),e.beginPath(),e.ellipse(0,0,t*.16,t*.62,0,0,Math.PI*2),e.fill(),e.globalAlpha=.5,e.lineWidth=2,e.strokeStyle=`#000`,e.beginPath(),e.moveTo(0,-t*.6),e.lineTo(0,t*.7),e.stroke()}),n(11,(e,t)=>{let n=e.createImageData(Td,Td);for(let e=0;e<Td;e++)for(let t=0;t<Td;t++){let r=Math.abs(t-Td/2+.5)/(Td/2),i=Math.abs(e-Td/2+.5)/(Td/2),a=(Math.exp(-r*r*18)*.9+Math.exp(-r*r*3)*.45)*Math.min(1,(1-i)*6),o=(e*Td+t)*4;n.data[o]=n.data[o+1]=n.data[o+2]=255,n.data[o+3]=Math.min(255,a*255)}e.putImageData(n,11%Ed*Td,Math.floor(11/Ed)*Td)}),e}var kd=`
attribute vec4 aData; attribute vec2 aSize; attribute vec3 aColor;
varying vec2 vUv; varying vec3 vCol; varying float vNear; varying float vA;
void main(){
  vec3 c = instanceMatrix[3].xyz;
  float cs = cos(aData.y), sn = sin(aData.y);
  vec2 p = vec2(position.x * aSize.x, position.y * aSize.y);
  p = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
  vec3 wp;
  vec2 tuv = uv;
  if (aData.z > 2.5) {                                         // 繞軸看板（光箭、斬擊線）：長度沿水平軸 (cos rot, sin rot)，寬度永遠朝鏡頭攤開
    vec2 q = vec2(position.x * aSize.x, position.y * aSize.y);
    vec3 ax = vec3(cs, 0.0, sn), side = normalize(cross(ax, normalize(cameraPosition - c)) + vec3(0.0, 1e-4, 0.0));
    wp = c + ax * q.x + side * q.y; tuv = vec2(uv.y, uv.x);
  } else if (aData.z > 1.5) {                                         // 直立的長條（光束側面）：長度沿 (cos rot, sin rot) 水平方向
    vec2 q = vec2(position.x * aSize.x, position.y * aSize.y);
    wp = c + vec3(cs * q.x, q.y, sn * q.x); tuv = vec2(uv.y, uv.x);
  } else if (aData.z > 0.5) wp = c + vec3(p.x, 0.0, p.y);     // 平放（魔法陣、衝擊波）
  else {
    vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp = c + r * p.x + u * p.y;                                  // 面向鏡頭
  }
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vNear = aData.z > 0.5 ? clamp((length(mv.xyz) - 0.6) / 2.0, 0.0, 1.0)       // 平放／直立的大面：逐點淡化（腳下那一塊淡、遠處照亮）
                       : clamp((-(viewMatrix * vec4(c, 1.0)).z - 1.0) / 3.0, 0.2, 1.0);   // 貼臉時變淡，不糊住視線
  float cell = aData.x; vec2 cr = vec2(mod(cell, ${Ed}.0), floor(cell / ${Ed}.0));
  vUv = vec2((cr.x + tuv.x) / ${Ed}.0, 1.0 - (cr.y + 1.0 - tuv.y) / ${Dd}.0);
  vCol = aColor; vA = aData.w;
}`,Ad=`
uniform sampler2D uMap; uniform float uGain; varying vec2 vUv; varying vec3 vCol; varying float vNear; varying float vA;
void main(){
#ifdef NORMAL_BLEND
  vec4 t = texture2D(uMap, vUv); float a = t.a * vA; if (a < 0.02) discard; gl_FragColor = vec4(t.rgb * vCol, a);
#else
  float a = texture2D(uMap, vUv).a * vNear * uGain * vA; if (a < 0.004) discard; gl_FragColor = vec4(vCol * a, a);
#endif
}`,jd=null,Md=class{constructor(e,t=320,{normal:n=!1}={}){this.cap=t,this.items=[],this.uGain={value:1};let r=new Ra(1,1);this.aData=new ra(new Float32Array(t*4),4).setUsage(un),this.aSize=new ra(new Float32Array(t*2),2).setUsage(un),this.aColor=new ra(new Float32Array(t*3),3).setUsage(un),r.setAttribute(`aData`,this.aData),r.setAttribute(`aSize`,this.aSize),r.setAttribute(`aColor`,this.aColor);let i=jd;if(!i)try{i=jd=new Ea(Od()),i.colorSpace=rn,i.generateMipmaps=!0,i.minFilter=Ue}catch{}this.mat=new Xa({uniforms:{uMap:{value:i},uGain:this.uGain},defines:n?{NORMAL_BLEND:1}:{},vertexShader:kd,fragmentShader:Ad,transparent:!0,depthWrite:!1,blending:n?1:2,side:2}),this.mesh=new da(r,this.mat,t),this.mesh.instanceMatrix.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=6,this.mesh.visible=!!i,e.add(this.mesh),this.m=new G,this.c=new K}add(e,t){this.items.length>=this.cap&&this.items.shift();let n={t:0,life:e,x:0,y:0,z:0,w:1,h:1,rot:0,spin:0,a:1,flat:!1,cell:0,...t};return t.size!=null&&(n.w=n.h=t.size),n.col=new K(t.color??0xffffff),this.items.push(n),n}pop(e,t,n,r,i,a,o=.3,{grow:s=.8,flat:c=!1,rot:l=Math.random()*6.283,spin:u=0,a:d=1}={}){return this.add(o,{x:e,y:t,z:n,cell:r,size:i,color:a,flat:c,rot:l,spin:u,upd:(e,t)=>{e.w=e.h=i*(.55+s*Math.sqrt(t)),e.a=d*(1-t)*(1-t*.5)}})}update(e){let t=0;for(let n=this.items.length-1;n>=0;n--){let r=this.items[n];r.t+=e;let i=r.t/r.life;if(i>=1||r.alive&&!r.alive()){this.items.splice(n,1);continue}if(r.rot+=r.spin*e,r.upd?.(r,i,e),r.a<=.003)continue;this.m.makeTranslation(r.x,r.y,r.z),this.mesh.setMatrixAt(t,this.m);let a=this.aData.array;a[t*4]=r.cell,a[t*4+1]=r.rot,a[t*4+2]=r.ribbon?3:r.vertical?2:+!!r.flat,a[t*4+3]=r.a,this.aSize.array[t*2]=r.w,this.aSize.array[t*2+1]=r.h,this.aColor.array[t*3]=r.col.r,this.aColor.array[t*3+1]=r.col.g,this.aColor.array[t*3+2]=r.col.b,t++}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.aData.needsUpdate=this.aSize.needsUpdate=this.aColor.needsUpdate=!0}},Nd=class{constructor(e,t=160){this.cap=t,this.n=0,this.items=[],this.mesh=new da(new Fa(.16,0),new Qa({color:0xffffff,flatShading:!0}),t),this.mesh.instanceMatrix.setUsage(un),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.setColorAt(0,new K),this.mesh.instanceColor.setUsage(un),e.add(this.mesh),this.o=new Dr,this.c=new K}burst(e,t,n,r=10,i=8,a=4864560,o=1){this.c.set(a);for(let a=0;a<r;a++){this.items.length>=this.cap&&this.items.shift();let r=Math.random()*6.283,a=.45+Math.random()*.55,s=i*(.45+Math.random()*.55),c=.6+Math.random()*.5;this.items.push({x:e,y:Math.max(.2,t),z:n,vx:Math.cos(r)*s*(1-a*.5),vy:a*s*1.2,vz:Math.sin(r)*s*(1-a*.5),rx:Math.random()*6,ry:Math.random()*6,wx:(Math.random()-.5)*18,wy:(Math.random()-.5)*18,t:0,life:1.1+Math.random()*.7,s:o*(.6+Math.random()*1.1),r:this.c.r*c,g:this.c.g*c,b:this.c.b*c})}}update(e){let t=0;for(let n=this.items.length-1;n>=0;n--){let r=this.items[n];if(r.t+=e,r.t>=r.life){this.items.splice(n,1);continue}r.vy-=20*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=r.wx*e,r.ry+=r.wy*e,r.y<.08&&(r.y=.08,r.vy*=-.32,r.vx*=.6,r.vz*=.6,r.wx*=.6,r.wy*=.6);let i=r.t/r.life,a=r.s*(i>.7?(1-i)/.3:1);this.o.position.set(r.x,r.y,r.z),this.o.rotation.set(r.rx,r.ry,0),this.o.scale.setScalar(a),this.o.updateMatrix(),this.mesh.setMatrixAt(t,this.o.matrix),this.mesh.setColorAt(t,this.c.setRGB(r.r,r.g,r.b)),t++}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Pd=class{constructor(e){if(this.t=9,this.cool=0,this.lines=[],typeof document>`u`||!e?.parentNode)return;let t=this.cv=document.createElement(`canvas`);t.className=`impact-fx`,Object.assign(t.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,pointerEvents:`none`,display:`none`}),e.parentNode.insertBefore(t,e.nextSibling),this.g=t.getContext(`2d`)}fire(e,t,{tint:n=`#cfe8ff`,strength:r=1,invert:i=!0,intensity:a=1}={}){if(!this.g||this.cool>0||a<=.05)return!1;this.cool=1.4,this.t=0,this.sx=e,this.sy=t,this.tint=n,this.k=Math.min(1,r)*a,this.invert=i&&a>=.5,this.lines.length=0;for(let e=0;e<64;e++){let t=(e+Math.random()*.8)/64*Math.PI*2;this.lines.push({a:t,w:.006+Math.random()*.022,r0:.12+Math.random()*.25})}return!0}update(e){if(this.cool=Math.max(0,this.cool-e),!this.g)return;let t=.32;if(this.t>=t){this.cv.style.display!==`none`&&(this.cv.style.display=`none`);return}this.t+=e;let n=Math.round(innerWidth/2),r=Math.round(innerHeight/2);(this.cv.width!==n||this.cv.height!==r)&&(this.cv.width=n,this.cv.height=r),this.cv.style.display=`block`;let i=this.g,a=this.t,o=this.k,s=this.sx/2,c=this.sy/2,l=Math.hypot(n,r);i.clearRect(0,0,n,r);let u=(e,t,n)=>{i.globalAlpha=t,i.fillStyle=e,i.beginPath();for(let e of this.lines){let t=l*e.r0*(1-n*.6);i.moveTo(s+Math.cos(e.a-e.w)*l,c+Math.sin(e.a-e.w)*l),i.lineTo(s+Math.cos(e.a)*t,c+Math.sin(e.a)*t),i.lineTo(s+Math.cos(e.a+e.w)*l,c+Math.sin(e.a+e.w)*l)}i.fill()};if(this.invert&&a<.07)i.globalAlpha=.82*o,i.fillStyle=`#05060c`,i.fillRect(0,0,n,r),u(`#ffffff`,.95*o,0);else if(this.invert&&a<.13)i.globalAlpha=.55*o,i.fillStyle=this.tint,i.fillRect(0,0,n,r),u(`#0b0d1a`,.7*o,.5);else{let e=Math.min(1,(a-(this.invert?.13:0))/(t-(this.invert?.13:0))),d=i.createRadialGradient(s,c,0,s,c,l*.7);d.addColorStop(0,this.tint),d.addColorStop(1,`rgba(0,0,0,0)`),i.globalAlpha=.45*o*(1-e),i.fillStyle=d,i.fillRect(0,0,n,r),u(`#ffffff`,.5*o*(1-e),.3+e)}i.globalAlpha=1}clear(){this.t=9,this.cool=0,this.cv&&(this.cv.style.display=`none`)}},Fd={uniforms:{tDiffuse:{value:null},uTint:{value:new K(1,1,1)},uTintAmt:{value:0},uContrast:{value:1.06},uSat:{value:1.1},uVig:{value:.28},uFlash:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 uTint; uniform float uTintAmt, uContrast, uSat, uVig, uFlash; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(l), col, uSat); col = (col - 0.5) * uContrast + 0.5;
    col = mix(col, col * uTint * 1.3 + uTint * 0.05, uTintAmt);
    col += uTint * uFlash;
    float v = smoothstep(0.85, 0.25, length(vUv - 0.5) * 1.2); col *= mix(1.0 - uVig, 1.0, v);
    gl_FragColor = vec4(max(col, 0.0), c.a); }`},Id=new Set([`dimension_sever`,`booger_barrage`,`sun_arrow`,`angel_descent`]),Ld={fire:0xff8a3a,lightning:0xcfe3ff,wind:0x9fffd0,ice:0x9fe6ff,meteor:0xcfe8ff,rift:0xd8b4ff,rift_wave:0xd8b4ff,parry:0xfff0c0,booger:0x9be15d,poison:0xb07aff,arrow:0xffe27a,arrow_rain:8384767,orbit_orbs:0xc89bff,wisp:0x9fffe8,holy_aura:0xfff0a0,holy:0xfff3b0,holy_smite:0xfff7d0,lance:0xfff3b0,thundercloud:0xcfe3ff,enemy_shot:0xff4a6a,boss_shot:0xff3aa0},Rd=1.65,zd=e=>{let t=7;for(let n of String(e))t=t*31+n.charCodeAt(0)>>>0;return t%1e5},Bd={xp:new K(5955839),big:new K(0xc58bff),gold:new K(0xffd34a),heal:new K(7012234),level:new K(0xfff2a0)},Vd=class{constructor(e,{maxWidth:t=1280,maxHeight:n=720}={}){this.canvas=e,this.maxW=t,this.maxH=n,this.renderer=new Du({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(1),this.scene=new Lr,this.camera=new Ho(70,16/9,.1,400),this.raycaster=new ps,this.ground=new Pi(new H(0,1,0),0),this.shake=0,this.bob=0,this.hurtDir=null,this.impact=new Pd(e),this.kick=0,this.hitStop=0,this.fxk=1,this.damageTexts=[],this.corpses=[],this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerWidth,t=innerHeight,n=Math.min(1,this.maxW/e,this.maxH/t);this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.canvas.style.width=`100%`,this.canvas.style.height=`100%`,this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}async attach(e,t){this.detach(),this.ready=!1,this.sim=e,this.data=t,this.townWorld=null,this.camp=null;let n=this.scene;if(n.clear(),this.world=Xu(n,{arena:e.arena,theme:e.stage.theme,seed:zd(e.stageId||`x`),variant:e.stage.id}),e.setObstacles?.(this.world.obstacles),this.atlas=this.atlas||await Qu(t.enemies),this.sim!==e)return;this.enemyBatch=new rd(n,this.atlas,e.maxEnemies+120,n.fog),this.nearBatch=new rd(n,this.atlas,96,n.fog,{smooth:!0});let r=new ja(1,12);r.rotateX(-Math.PI/2),this.shadows=new da(r,new Hi({color:0,transparent:!0,opacity:.28,depthWrite:!1}),e.maxEnemies+120),this.shadows.instanceMatrix.setUsage(un),this.shadows.frustumCulled=!1,n.add(this.shadows),this.glow=new od(n,600),this.sfx=new ud(n,256),this.proc=new Md(n,320),this.debris=new Nd(n,160),this.procN=new Md(n,48,{normal:!0}),this.spawners=[],this.ultSeen={},this.gp=new qu(n),this.burns=[],this.grade={amt:0,flash:0,color:new K(1,1,1)},this.gemMesh=new da(new La(.22,0),new Qa({color:0xffffff,emissive:3824272,emissiveIntensity:.8,flatShading:!0}),400),this.gemMesh.instanceMatrix.setUsage(un),this.gemMesh.frustumCulled=!1,n.add(this.gemMesh);let i=()=>{let e=new Qa({color:0xd8a040,emissive:4860424,emissiveIntensity:.5,flatShading:!0}),t=new Qa({color:0xffd36b,emissive:9071120,emissiveIntensity:.8,flatShading:!0}),n=new Or,r=new J(new Aa(1.1,.6,.75),e);r.position.y=-.1,n.add(r);let i=new Or;i.position.set(0,.2,-.375),n.add(i);let a=new J(new Ma(.375,.375,1.1,10,1,!1,0,Math.PI),e);a.rotation.z=Math.PI/2,a.rotation.y=Math.PI/2,a.position.z=.375,i.add(a);for(let e of[-.45,.45]){let r=new J(new Aa(.1,.64,.79),t);r.position.set(e,-.1,0),n.add(r);let a=new J(new Ma(.39,.39,.1,10,1,!1,0,Math.PI),t);a.rotation.z=Math.PI/2,a.rotation.y=Math.PI/2,a.position.set(e,0,.375),i.add(a)}let o=new J(new Aa(.18,.22,.06),t);return o.position.set(0,.12,.4),n.add(o),n.material=e,n.userData.lid=i,n};this.chestMesh=i(),this.bigChest=i(),this.bigChest.scale.setScalar(2.2),this.bigChest.material.color.set(0xff6ad5),this.bigChest.visible=!1,n.add(this.bigChest),this.bigChestT=0,this.chestMesh.visible=!1,n.add(this.chestMesh),this.chests=[],this.auraMesh=new J(new za(.85,1,48),new Hi({color:0xfff0a0,transparent:!0,opacity:.45,blending:2,depthWrite:!1,side:2})),this.auraMesh.rotation.x=-Math.PI/2,this.auraMesh.visible=!1,n.add(this.auraMesh),this.altarMesh=new J(new Ma(1.4,1.8,1.2,6),new Qa({color:0xe8e0ff,emissive:6970111,emissiveIntensity:.6,flatShading:!0})),this.altarMesh.visible=!1,n.add(this.altarMesh),this.fx=new yd(n),this.corpses.length=0,this.damageTexts.length=0;let a=e.bus;this.offs=[a.on(`fx:explode`,t=>{this.fx.explode(t.x,t.y,t.z,t.r,Ld[t.skill]??0xffa040,Math.hypot(t.x-e.player.x,t.z-e.player.z)),this.sfx.flash(t.x,(t.y||0)+.8,t.z,Math.min(9,(t.r||2)*1.6),t.skill===`meteor`?sd.seal:sd.impact,t.skill===`meteor`?.6:.35),t.skill===`meteor`&&this.addShake(.6),this.juiceExplode(t)}),a.on(`fx:lightning`,e=>{this.fx.lightning(e.points,e.small),e.small||this.addShake(.15);for(let t of e.points)this.proc.pop(t.x,.9,t.z,Z.flare,e.small?2.4:4.5,0xcfe3ff,.22),this.proc.pop(t.x,1,t.z,Z.star,e.small?1.6:3,0xffffff,.16),this.proc.pop(t.x,.1,t.z,Z.shock,e.small?2.5:4.5,0xbfdcff,.3,{flat:!0,grow:1.2});e.small||this.addKick(1.5);for(let t of e.points)this.gp.emit(t.x,.4,t.z,{n:e.small?30:110,kind:Hu.spark,color:0xbfdcff,speed:e.small?9:16,up:5,life:.7,size:.28,grav:18,drag:.8}),this.gp.emit(t.x,1.5,t.z,{n:e.small?10:40,kind:Hu.glow,color:0x9fc4ff,speed:3,life:.5,size:.9,spread:1.5});e.small||this.gradePulse(0xb8d4ff,.25,.12)}),a.on(`fx:ice`,t=>this.fx.iceWall(t.x,t.z,t.w,t.angle,e.skillStats(`ice`)?.duration||5)),a.on(`fx:rift`,e=>{this.fx.rift(e.points),e.hits&&this.addShake(.12)}),a.on(`fx:meteor_warn`,e=>{this.fx.meteorWarn(e.x,e.z,e.r,e.delay),this.magicCircles(e.x,e.z,e.r,e.delay,0x9fd8ff,3)}),a.on(`fx:nova`,e=>this.fx.nova(e.x,e.z,e.r,e.color)),a.on(`zone:spawn`,t=>{t.kind===`hazard`?this.fx.hazard(t.x,t.z,t.r,Math.max(.2,t.delay||.8)):t.kind===`fire`?(this.fx.fireZone(t.x,t.z,t.r,t.life),this.burns.push({x:t.x,z:t.z,r:t.r,color:0xff6a1a,until:e.time+t.life,rate:90+t.r*50,height:1.1,size:1})):t.kind===`defend`?this.fx.defendZone(t):(t.kind===`mine`||t.kind===`pool`||t.kind===`rain`||t.kind===`rift_linger`||t.kind===`sanctum`)&&this.fx.classZone(t)}),a.on(`fx:holy`,e=>{this.fx.holyRing(e.x,e.z,e.r,e.echo?.3:.4),e.echo||this.fx.particles.burst(e.x,.6,e.z,0xfff3b0,14,e.r*1.6,.45,.5)}),a.on(`fx:smite`,t=>{for(let e=0;e<8;e++)this.fx.particles.burst(t.x,6-e*.75,t.z,0xfff7d0,2,.6,.35,.4);this.fx.ring(t.x,t.z,Math.max(1.2,t.r),0xfff7d0,.35),t.r&&this.fx.explode(t.x,.4,t.z,t.r,0xfff3b0,Math.hypot(t.x-e.player.x,t.z-e.player.z)),this.magicCircles(t.x,t.z,Math.max(1.2,t.r||1.2),.45,0xffe9a0,2,!0),this.proc.pop(t.x,1.2,t.z,Z.star,2.6,0xfff7d0,.2)}),a.on(`player:heal`,t=>{t.value>=2&&this.fx.particles.burst(e.player.x,1,e.player.z,9109408,Math.min(12,3+t.value),1.5,.7,.5,-3)}),a.on(`player:holyshield`,t=>{t.broke&&this.fx.ring(e.player.x,e.player.z,3,0xfff3b0,.4)}),a.on(`player:parry`,e=>{e.blocked&&(this.fx.nova(e.x,e.z,4.5,0xfff0c0),this.addShake(.2))}),a.on(`chest:open`,t=>{if(t.source!==`boss`)return;let n=this.lastBossPos||e.player;this.bigChest.position.set(n.x,.9,n.z),this.bigChest.visible=!0,this.bigChestT=0,this.bigChest.userData.lid.rotation.x=0}),a.on(`boss:defeated`,e=>{this.lastBossPos={x:e.x,z:e.z}}),a.on(`player:dodge`,e=>{if(e.fromX!=null)for(let t=0;t<=6;t++){let n=t/6;this.fx.particles.burst(e.fromX+(e.x-e.fromX)*n,1,e.fromZ+(e.z-e.fromZ)*n,0xbfe8ff,2,1.2,.5,.35,0)}}),a.on(`enemy:windup`,t=>{if(t.kind===`fuse`){let n=e.enemies.active.find(e=>e.id===t.id);n&&this.fx.hazard(t.x,t.z,n.def.blast_radius??2.5,Math.max(.3,n.timer||.75))}}),a.on(`zone:end`,e=>{e.kind===`hazard`&&e.r>3&&this.addShake(.15)}),a.on(`boss:defeated`,e=>{this.addShake(.9),this.fx.particles.burst(e.x,2,e.z,0xffd36b,80,12,1.4,1.2),this.fx.nova(e.x,e.z,14,0xffd36b)}),a.on(`enemy:hit`,e=>{this.fx.particles.burst(e.x,(e.y||0)+.9,e.z,e.crit?0xffe066:0xffffff,e.crit?6:3,4,.35,.4),e.crit?this.proc.pop(e.x,(e.y||0)+1,e.z,Z.star,2,0xfff1b0,.2,{grow:1.1}):Math.random()<.5&&this.proc.pop(e.x,(e.y||0)+1,e.z,Z.star,1,0xffffff,.12),this.gp.emit(e.x,(e.y||0)+.9,e.z,{n:e.crit?24:8,kind:Hu.spark,color:e.crit?0xffe9a0:0xffffff,speed:8,up:3,life:.4,size:.22,grav:16,drag:1}),this.damageTexts.length<60&&this.damageTexts.push({x:e.x,y:(e.y||0)+1.8,z:e.z,v:e.amount,crit:e.crit,t:0})}),a.on(`enemy:die`,e=>{let n=t.enemies.get(e.type);this.fx.particles.burst(e.x,(e.y||0)+.6,e.z,n?.color||`#ffffff`,e.elite||e.boss?30:8,5,.6,.7),(this.corpses.length<80||e.boss)&&this.corpses.push({...e,def:n,t:0}),e.boss&&this.addShake(.8),e.elite||e.boss?this.juiceKill(e,n):this.gp.emit(e.x,(e.y||0)+.7,e.z,{n:40,kind:Hu.glow,color:n?.color||0xffffff,speed:5,up:1.5,life:.6,size:.45,spread:.6,drag:2})}),a.on(`player:hurt`,e=>{this.addShake(.25)}),a.on(`chest:open`,()=>this.fx.particles.burst(e.player.x,1,e.player.z,0xffd36b,30,6,.9,.8)),a.on(`event:altar`,e=>{this.fx.ring(e.x,e.z,4,0x9fffb0,.8),this.fx.particles.burst(e.x,1,e.z,0x9fffb0,30,5,1,.8)}),a.on(`fx:ult`,t=>{this.ultSeen[t.skill]=e.time,this.ult(t)}),a.on(`skill:cast`,t=>{Id.has(t.skill)&&!(e.time-(this.ultSeen[t.skill]??-9)<.25)&&this.ult({skill:t.skill,target:t.target,fallback:!0})}),a.on(`player:levelup`,()=>{this.fx.ring(e.player.x,e.player.z,4,8381439,.7),this.proc.add(.9,{x:e.player.x,y:.1,z:e.player.z,cell:Z.rune,flat:!0,color:8381439,spin:1.5,upd:(t,n)=>{t.x=e.player.x,t.z=e.player.z,t.y=.1+n*2.2,t.w=t.h=3.2+n*1.5,t.a=.8*(1-n)}})})],this.ready=!0}detach(){(this.offs||[]).forEach(e=>e()),this.offs=[]}addShake(e){this.shake=Math.max(this.shake,e)}addKick(e){this.kick=Math.max(this.kick,e)}addHitStop(e){this.hitStop=Math.max(this.hitStop,e)}impactAt(e,t,n,r){let i=this.worldToScreen(e,t,n);return this.impact.fire(i.front?i.x:innerWidth/2,i.front?i.y:innerHeight/2,{intensity:this.fxk,...r})}magicCircles(e,t,n,r,i,a=3,o=!1){for(let s=0;s<a;s++){let a=s?n*(.9+s*.85):.12,c=s?n*1.7*(1-(s-1)*.3):n*2.4,l=(s%2?-1:1)*(.9+s*.6);this.proc.add(r,{x:e,y:a,z:t,cell:s?s===1?Z.rune:Z.runeInner:Z.rune,flat:!s,color:i,spin:l,rot:Math.random()*6.283,upd:(e,t)=>{let n=Math.min(1,t*r/(o?.08:.25)),i=t>.92?(1-t)/.08:1;e.w=e.h=c*(.6+.4*n),e.a=(o?.9:.5+.6*t)*n*i*(s?1:1.1),e.y=a*(o?1:.7+.3*n)}})}this.proc.add(r,{x:e,y:.1,z:t,cell:Z.glyphs,flat:!0,color:i,spin:-.5,upd:(e,t)=>{e.w=e.h=n*2.9,e.a=.5*Math.min(1,t*6)*(t>.92?(1-t)/.08:1)}})}juiceExplode(e){let t=e.r||2,n=(e.y||0)+.7,r=Ld[e.skill]??0xffa040,i=e.skill===`meteor`;this.gpExplode(e.x,e.z,t,i?4892927:r,i),this.proc.pop(e.x,n,e.z,Z.burst,t*(i?2.2:1.5),r,i?.3:.2),this.proc.pop(e.x,n,e.z,Z.flare,t*(i?3.4:2),0xffffff,i?.35:.22,{a:.8}),this.proc.pop(e.x,.12,e.z,Z.shock,t*2.2,r,i?.55:.35,{flat:!0,grow:1.4}),this.debris.burst(e.x,.3,e.z,i?26:Math.min(8,Math.round(t*1.5)),i?13:6+t,this.world?.debrisColor??4865331,i?1.6:.9),i?(this.proc.pop(e.x,.15,e.z,Z.shock,t*3.2,0xffffff,.7,{flat:!0,grow:1.6,a:.7}),this.impactAt(e.x,n,e.z,{tint:`#bfe2ff`,strength:1}),this.addKick(5),this.addHitStop(.08)):t>=3&&this.addKick(1.2)}gpExplode(e,t,n,r,i=!1){let a=this.gp;i?(a.emit(e,.5,t,{n:420,kind:Hu.fire,color:r,dir:{x:0,y:1,z:0},cone:1.2,speed:16,life:1.2,size:3,spread:n*.8,drag:1.6,grav:2}),a.emit(e,.4,t,{n:260,kind:Hu.fire,color:6990079,flat:!0,speed:24,life:.8,size:2,spread:1,drag:2.8}),a.emit(e,1,t,{n:320,kind:Hu.spark,color:r,speed:26,up:8,life:1.3,size:.35,grav:16,drag:.6}),a.emit(e,2,t,{n:90,kind:Hu.smoke,color:2500656,speed:4,up:5,life:3.2,size:6,spread:n,drag:.8,grav:-.6}),this.burns.push({x:e,z:t,r:n*1.1,color:r,until:this.sim.time+3,rate:220,height:2.2,size:2.2}),this.gradePulse(0x9ec8ff,.55,.35)):(a.emit(e,.6,t,{n:30+n*18,kind:Hu.fire,color:r,speed:3+n*1.6,up:3,life:.75,size:1.3+n*.35,spread:n*.4,drag:2}),a.emit(e,.8,t,{n:20+n*10,kind:Hu.spark,color:r,speed:10+n*2,up:4,life:.8,size:.25,grav:14,drag:.8}),a.emit(e,1,t,{n:6+n*3,kind:Hu.smoke,color:3026484,speed:1.5,up:2.5,life:1.8,size:2+n*.6,spread:n*.5,drag:.8}),n>=2.5&&this.burns.push({x:e,z:t,r:n*.6,color:r,until:this.sim.time+1.4,rate:60+n*20,height:.9,size:.8}))}ult(e){let t=this.sim,n=t.player,r=e.yaw??n.yaw;if(e.skill===`dimension_sever`){let i=e.x??n.x,a=e.z??n.z,o=e.r??14;this.severSlash(i,a,r,o,e.slash??0),e.fallback&&this.spawners.push({at:t.time+.35,once:()=>this.severSlash(i,a,r,o,1)})}else if(e.skill===`booger_barrage`){let t=e.r??12,r=e.drops||Array.from({length:20},(e,r)=>{let i=Math.random()*6.283,a=2.5+Math.sqrt(Math.random())*(t-2.5);return{x:n.x+Math.cos(i)*a,z:n.z+Math.sin(i)*a,delay:.5+r*.09+Math.random()*.15,r:2.6}});for(let e of r)this.boogerDrop(e.x,e.z,e.r??2.6,e.delay??.8);this.gradePulse(0xb8ff7a,.25,.1)}else e.skill===`sun_arrow`?this.sunArrow(e.x??n.x,e.z??n.z,r,e.w??5,e.len??60):e.skill===`angel_descent`&&this.angelDescent(e.life??6,e.r??8)}severSlash(e,t,n,r,i){let a=0xc48aff,o=n+(i?Math.PI/4:0);for(let n=0;n<4;n++){let i=o+n*Math.PI/2,s=Math.cos(i),c=Math.sin(i),l={x:e+s*1.5,z:t+c*1.5},u={x:e+s*r,z:t+c*r};this.fx.rift([l,u],.7,.9),this.proc.add(.65,{x:e,y:1.2,z:t,cell:Z.beam,ribbon:!0,rot:i,color:a,upd:(n,i)=>{let a=1.5+(r-1.5)*Math.min(1,i*8);n.x=e+s*(1.5+a)/2,n.z=t+c*(1.5+a)/2,n.w=a-1.5+2,n.h=3.2*(1-i*.6),n.a=(1-i)*1.3}}),this.proc.add(.4,{x:e,y:1.2,z:t,cell:Z.beam,ribbon:!0,rot:i,color:0xffffff,upd:(n,i)=>{let a=1.5+(r-1.5)*Math.min(1,i*10);n.x=e+s*(1.5+a)/2,n.z=t+c*(1.5+a)/2,n.w=a-1.5+2,n.h=.9*(1-i),n.a=1-i}}),this.proc.add(.9,{x:e,y:.15,z:t,cell:Z.beam,flat:!0,rot:Math.PI/2-i,color:0xe8d4ff,upd:(n,i)=>{let a=1.5+(r-1.5)*Math.min(1,i*6);n.x=e+s*(1.5+a)/2,n.z=t+c*(1.5+a)/2,n.w=2.4*(1-i*.5),n.h=a-1.5+2,n.a=1-i}});for(let n=0;n<=5;n++){let i=.1+n/5*.9;this.gp.emit(e+s*r*i,1+Math.random()*3,t+c*r*i,{n:22,kind:Hu.glow,color:a,speed:3,up:1.5,life:.8,size:.7,spread:.8,drag:2})}this.gp.emit(e,1.5,t,{n:80,kind:Hu.spark,color:0xffffff,speed:18,up:3,life:.6,size:.25,grav:10,drag:1})}this.proc.pop(e,.15,t,Z.shock,r*2.2,a,.5,{flat:!0,grow:1.2}),this.magicCircles(e,t,3,.5,a,1,!0),this.addShake(.5),this.addKick(i?3:4),this.addHitStop(.06),this.gradePulse(0xb48aff,.45,.25),i||this.impactAt(e-Math.sin(n)*6,1.5,t-Math.cos(n)*6,{tint:`#dcc0ff`})}boogerDrop(e,t,n,r){let i=2.2+n*.6,a=(Math.random()-.5)*8,o=[`噗！`,`啵！`,`咕嘰！`,`噗嘰！`,`啪！`];this.fx.rings.take(r,e,.09,t,8372288,(e,t)=>{e.s=n*(1.2-t*.2),e.a=.12+.2*t});let s=!1;this.procN.add(r+.45,{x:e,y:26,z:t,cell:Z.booger,color:0xffffff,size:i,spin:a,upd:(a,c,l)=>{let u=a.t;if(u<r){let e=u/r;a.y=26*(1-e*e)+i*.4,a.w=i*(1-.15*e),a.h=i*(1+.25*e),a.a=Math.min(1,u*6);return}s||(s=!0,a.spin=0,a.rot=0,this.gp.emit(e,.5,t,{n:70,kind:Hu.glow,color:9166922,speed:9,up:6,life:.9,size:.6,grav:16,drag:.8}),this.gp.emit(e,.3,t,{n:30,kind:Hu.smoke,color:6982202,speed:3,up:1,life:1.2,size:2.2,spread:n*.6,drag:1.5}),this.proc.pop(e,.12,t,Z.shock,n*2.4,0x9be15d,.4,{flat:!0,grow:1.3}),this.proc.pop(e,1,t,Z.burst,n*1.6,0x9be15d,.25),this.debris.burst(e,.3,t,4,6,6989882,.9),this.damageTexts.length<60&&this.damageTexts.push({x:e,y:2.6,z:t,v:o[Math.floor(Math.random()*o.length)],crit:!0,t:0}),this.addShake(.18));let d=(u-r)/.45;a.y=i*.3*(1-Math.abs(Math.sin(d*Math.PI*2))*.4),a.w=i*(1+.5*Math.sin(d*Math.PI)*(1-d)),a.h=i*(1-.45*Math.sin(d*Math.PI)*(1-d)),a.a=d>.6?(1-d)/.4:1}})}sunArrow(e,t,n,r,i){let a=-Math.sin(n),o=-Math.cos(n),s=0xffd86a;this.proc.add(.3,{x:e+a*1.6,y:1.4,z:t+o*1.6,cell:Z.flare,color:0xfff2c0,upd:(e,t)=>{e.w=e.h=.5+t*3,e.a=.4+t*.6}}),this.proc.add(.3,{x:e+a*1.8,y:1.4,z:t+o*1.8,cell:Z.runeInner,color:s,spin:6,upd:(e,t)=>{e.w=e.h=1+t*2.5,e.a=t}}),this.gp.emit(e+a*1.6,1.4,t+o*1.6,{n:60,kind:Hu.glow,color:s,speed:-3,life:.3,size:.4,spread:3,drag:0}),this.spawners.push({at:this.sim.time+.25,once:()=>{let c=.12,l=1.3,u=(n,r)=>{let s=4+(i-4)*Math.min(1,r/c);return n.x=e+a*(4+s)/2,n.z=t+o*(4+s)/2,s-4},d=e=>e<.3?1:Math.max(0,1-(e-.3)*1.3);this.proc.add(1,{y:.55,cell:Z.beam,flat:!0,rot:Math.PI-n,color:s,upd:(e,t)=>{e.h=u(e,t),e.w=r*1.2*d(t),e.a=(1-t*t)*1.2}}),this.proc.add(.7,{y:.5700000000000001,cell:Z.beam,flat:!0,rot:Math.PI-n,color:0xffffff,upd:(e,t)=>{e.h=u(e,t),e.w=r*.3*d(t),e.a=.7*(1-t)}});for(let n=0;n<22;n++){let u=5+(n/21)**1.3*(i-5),f=u/i*c,p=Math.min(1,u/18);this.proc.add(1,{x:e+a*u,y:l,z:t+o*u,cell:Z.flare,color:n%3?s:0xfff6d8,upd:(e,t)=>{let i=e.t-f;e.w=e.h=i<0?0:r*(.5+.6*p)*d(t)*(.85+.15*Math.sin(e.t*30+n)),e.a=i<0?0:(1-t)*(.35+.5*p)}})}this.proc.add(c,{y:l,cell:Z.star,color:0xffffff,size:r*1.4,upd:(n,r)=>{n.x=e+a*i*r,n.z=t+o*i*r,n.rot+=.3}});for(let n=0;n<24;n++){let u=(n+Math.random())/24*i;this.gp.emit(e+a*u,l,t+o*u,{n:16,kind:Hu.spark,color:s,speed:7,up:3,life:.7,size:.3,spread:r*.6,grav:6,drag:1.2,stagger:u/i*c})}this.proc.pop(e+a*3,l,t+o*3,Z.flare,r*1.1,0xfff2c0,.3,{a:.7}),this.addShake(.4),this.addKick(5),this.addHitStop(.07),this.gradePulse(0xffe08a,.5,.3),this.impactAt(e+a*12,l,t+o*12,{tint:`#fff0b0`})}})}angelDescent(e,t){let n=this.sim,r=n.player,i=0xffe9a0,a=n.time,o=()=>({x:-Math.sin(r.yaw),z:-Math.cos(r.yaw)});this.proc.add(e,{cell:Z.angel,color:i,upd:(t,n)=>{let i=t.t,a=o(),s=Math.min(1,+i),c=1-(1-s)*(1-s);t.x=r.x+a.x*14,t.z=r.z+a.z*14,t.y=22-c*17.8+Math.sin(i*1.6)*.25,t.w=t.h=10.5,t.a=(i<1?1:.8)*Math.min(1,(e-i)/.6)}}),this.proc.add(e,{cell:Z.flare,color:i,upd:t=>{let n=o(),i=Math.min(1,t.t);t.x=r.x+n.x*14.1,t.z=r.z+n.z*14.1,t.y=22-(1-(1-i)*(1-i))*17.8+3.6,t.w=t.h=3.6,t.a=.5*Math.min(1,(e-t.t)/.6)}}),this.proc.add(e,{cell:Z.rune,flat:!0,color:i,spin:.6,upd:(n,i)=>{n.x=r.x,n.z=r.z,n.y=.1,n.w=n.h=t*2.2,n.a=.55*Math.min(1,n.t*3,(e-n.t)/.5)}}),this.proc.add(e,{cell:Z.glyphs,flat:!0,color:0xfff6d0,spin:-.4,upd:n=>{n.x=r.x,n.z=r.z,n.y=.12,n.w=n.h=t*2.6,n.a=.45*Math.min(1,n.t*3,(e-n.t)/.5)}}),this.proc.add(.9,{x:r.x,y:.1,z:r.z,cell:Z.shock,flat:!0,color:i,upd:(e,n)=>{e.x=r.x,e.z=r.z,e.w=e.h=t*2.6*(.3+n),e.a=1-n}}),this.spawners.push({until:a+e,every:.07,acc:0,fn:()=>{let e=Math.random()*6.283,n=1.5+Math.random()*t,i=r.x+Math.cos(e)*n,a=r.z+Math.sin(e)*n,o=(Math.random()-.5)*2;this.proc.add(2.2,{x:i,y:7,z:a,cell:Z.feather,color:0xfff8e0,size:.7,rot:Math.random()*6,upd:(e,t)=>{e.y=7-t*6.8,e.x=i+Math.sin(e.t*2.5)*.6+o*t,e.rot=Math.sin(e.t*3)*.8,e.a=Math.min(1,e.t*4)*(1-t*t)*.9}})}}),this.spawners.push({until:a+e,every:.45,acc:0,fn:()=>{let e=Math.random()*6.283,n=2+Math.random()*(t-2),a=r.x+Math.cos(e)*n,o=r.z+Math.sin(e)*n;this.proc.add(.8,{x:a,y:5,z:o,cell:Z.beam,rot:0,color:i,upd:(e,t)=>{e.w=1.2,e.h=10,e.a=Math.sin(t*Math.PI)*.9}}),this.gp.emit(a,.3,o,{n:20,kind:Hu.glow,color:i,speed:.6,up:5,life:1.2,size:.4,spread:.6,drag:.5})}}),this.gp.emit(r.x,3,r.z,{n:300,kind:Hu.glow,color:i,speed:10,up:2,life:1.4,size:.6,drag:1.2}),this.impactAt(r.x-Math.sin(r.yaw)*7,8,r.z-Math.cos(r.yaw)*7,{tint:`#fff2c8`,invert:!1}),this.gradePulse(0xfff0c0,.4,.35),this.addKick(3)}gradePulse(e,t,n=0){this.grade.color.set(e),this.grade.amt=Math.max(this.grade.amt,t),this.grade.flash=Math.max(this.grade.flash,n)}juiceKill(e,t){let n=t?.size||(e.boss?4:2),r=(e.y||0)+n*.5;this.proc.pop(e.x,r,e.z,Z.burst,n*1.8,e.boss?0xffe9a0:0xffffff,.3),this.proc.pop(e.x,r,e.z,Z.star,n*1.5,0xffffff,.25,{grow:1.3}),this.proc.pop(e.x,.12,e.z,Z.shock,n*2.5,0xffe9a0,.5,{flat:!0,grow:1.5}),this.debris.burst(e.x,n*.4,e.z,e.boss?30:8,e.boss?12:7,t?.color||6969936,e.boss?1.8:1),this.gp.emit(e.x,r,e.z,{n:e.boss?900:160,kind:Hu.glow,color:t?.color||0xffffff,speed:e.boss?14:7,up:2,life:e.boss?1.6:.9,size:e.boss?1.1:.6,spread:n*.6,drag:1.4}),this.gp.emit(e.x,r,e.z,{n:e.boss?400:60,kind:Hu.spark,color:0xfff0c0,speed:e.boss?24:12,up:5,life:1.1,size:.3,grav:14,drag:.7}),e.boss?(this.impactAt(e.x,r,e.z,{tint:`#fff0c0`,strength:1}),this.addKick(7),this.addHitStop(.15),this.gradePulse(0xffe0a0,.5,.4)):(this.addKick(2),this.addHitStop(.04))}showTownScene(e=0){return this.scene.clear(),this.townWorld=Xu(this.scene,{arena:12,theme:`camp`,seed:11}),this.camp=wd(this.scene,e),this.townT=0,this.camp}renderIdle(e){if(!this.townWorld)return;this.townT+=e;let t=Math.sin(this.townT*.12)*.12,n=this.camera;n.position.set(-1.5+Math.sin(t)*2,3.4,12.5),n.lookAt(2.2,1,-.5),n.fov!==60&&(n.fov=60,n.updateProjectionMatrix()),this.townWorld.sky.position.copy(n.position),this.townWorld.update?.(this.townT),this.camp?.update(this.townT,e),this.renderer.render(this.scene,n)}clearScene(){this.detach(),this.sim=null,this.townWorld=null,this.camp=null,this.scene.clear(),this.scene.fog=null,this.scene.background=new K(855842),this.corpses.length=0,this.damageTexts.length=0,this.shake=0,this.kick=0,this.hitStop=0,this.impact.clear(),this.renderer.render(this.scene,this.camera)}screenToWorld(e,t,{snapPx:n=70}={}){let r=this.sim;if(!r)return null;let i=innerWidth,a=innerHeight,o=e*i,s=t*a,c=null,l=n,u=new H;for(let e of r.enemies.active){if(u.set(e.x,(e.y||0)+(e.def.size||1.2)*.5,e.z).project(this.camera),u.z>1)continue;let t=(u.x+1)/2*i,n=(1-u.y)/2*a,r=Math.hypot(t-o,n-s);r<l&&(l=r,c=e)}if(c)return{x:c.x,z:c.z,enemyId:c.id};this.raycaster.setFromCamera(new V(e*2-1,-(t*2-1)),this.camera);let d=new H;if(this.raycaster.ray.intersectPlane(this.ground,d)&&d.distanceTo(this.camera.position)<60)return{x:d.x,z:d.z};let f=this.raycaster.ray.direction;return{x:this.camera.position.x+f.x*30,z:this.camera.position.z+f.z*30}}worldToScreen(e,t,n){let r=new H(e,t,n).project(this.camera);return{x:(r.x+1)/2*innerWidth,y:(1-r.y)/2*innerHeight,front:r.z<1}}render(e,t=0,n={}){let r=this.sim;if(!r||!this.ready)return;let i=r.player,a=this.camera;this.lastDt=e,this.bob+=e*9*t,this.shake=Math.max(0,this.shake-e*1.8),this.shakeT=(this.shakeT||0)+e;let o=n.screenShake===!1?0:this.shake*this.shake*.35,s=this.shakeT,c=Math.sin(s*31)*.6+Math.sin(s*17.3+1)*.4,l=Math.sin(s*27.1+2)*.6+Math.sin(s*13.7)*.4,u=n.viewBob===!1?0:.012;a.position.set(i.x+c*o*.5,Rd+Math.sin(this.bob)*u*t+l*o*.3,i.z),this.kick=Math.max(0,this.kick-e*28);let d=(n.fov||70)-(n.screenShake===!1?0:this.kick);a.fov!==d&&(a.fov=d,a.updateProjectionMatrix()),a.rotation.set(-.06+l*o*.04,i.yaw+c*o*.04,0,`YXZ`),this.world.sky.position.copy(a.position),this.world.update?.(r.time);let f=(n.fxIntensity??1)*(r.victoryAt?.35:1);if(this.fx.setIntensity(f),this.fx.wallGain=r.victoryAt?.15:1,this.glow&&(this.glow.uGain.value=f),this.sfx&&(this.sfx.uGain.value=f),this.proc.uGain.value=f,this.fxk=f,this.world.emberColor!=null)for(this.emberT=(this.emberT||0)+e;this.emberT>.06;){this.emberT-=.06;let e=this.world.emberSpots;if(e.length&&Math.random()<.6){let t=e[Math.floor(Math.random()*e.length)];this.fx.particles.burst(t.x+(Math.random()-.5)*3,t.y+1,t.z+(Math.random()-.5)*3,this.world.emberColor,1,1.5,2.6,.7,-1.4)}else{let e=Math.random()*6.28,t=4+Math.random()*18;this.fx.particles.burst(i.x+Math.cos(e)*t,.3+Math.random()*3,i.z+Math.sin(e)*t,this.world.emberColor,1,.6,2.2,.35,-.5)}}let p=this.enemyBatch,m=new G,h=r.time,g=this.camera.position;p.begin();let _=0,v=[];for(let e of r.enemies.active){let t=e.def,n=this.atlas.index.get(e.type)??0,r=t.size||1.2,i=Math.floor(e.anim*(3+e.speed))%2,a=n+(e.flash>0?2:i),o=t.fly?Math.sin(e.anim*6)*.25:Math.abs(Math.sin(e.anim*5))*.06*r,s=e.state===`windup`||e.state===`aim`||e.state===`fuse`,c=s?1+Math.sin(h*(e.state===`fuse`?60:40))*.08:1,l=e.frozen>0?[.6,.85,1.3]:s?Math.sin(h*24)>0?[1.7,.6,.5]:[1.2,.8,.7]:null,u=Math.hypot(e.x-g.x,e.z-g.z),d=u-(e.r||.6)*.8,f=Math.min(1,Math.max(e.boss||e.elite?.08:.14,(d-.4)/(e.boss||e.elite?3.2:2.2))),y=[e.x,(e.y||0)+o,e.z,r*c,r*(e.state===`dash`?.9:1),a,e.flash>0?e.boss?.3:.6:0,f,l];f<.999?v.push({dc:u,args:y}):p.push(...y),m.makeScale(r*.45,1,r*.45),m.setPosition(e.x,.04,e.z),this.shadows.setMatrixAt(_++,m)}for(let t=this.corpses.length-1;t>=0;t--){let n=this.corpses[t];n.t+=e;let r=n.boss?2.4:.35,i=n.t/r;if(i>=1){this.corpses.splice(t,1);continue}if(n.boss){let e=n.def?.size||4,t=Math.max(0,(i-.2)/.8),r=i<.2?Math.sin(n.t*70)*.25:0,a=i<.2?.35+.15*Math.sin(n.t*40):Math.max(0,.3-t);i<.2&&Math.random()<.5&&this.fx.particles.burst(n.x+(Math.random()-.5)*e,.5+Math.random()*e*.6,n.z+(Math.random()-.5)*e,0xffe08a,3,3,.7,.5,.5);let o=Math.hypot(n.x-g.x,n.z-g.z),s=Math.min(1,Math.max(.25,(o-e*.4)/4)),c=i>.82?1-(i-.82)/.18:1,l=[n.x+r,-t*.4,n.z,e*(1+t*.9),e*Math.max(.1,1-t*1.05),(this.atlas.index.get(n.type)??0)+3,a,s*c,[1-t*.4,1-t*.45,1-t*.4]];v.push({dc:o,args:l});continue}let a=(n.def?.size||1.2)*(1-i*.6),o=Math.hypot(n.x-g.x,n.z-g.z),s=Math.min(1,Math.max(0,(o-a*.5)/3));s<=.02||p.push(n.x,(n.y||0)*(1-i),n.z,a*(1+i*.4),a,(this.atlas.index.get(n.type)??0)+3,(1-i)*s,s)}let y=this.nearBatch;y.begin(),v.sort((e,t)=>e.dc-t.dc);let b=v.splice(8);for(let e of b)e.args[7]=1,p.push(...e.args);p.end(),v.reverse();for(let e of v)y.push(...e.args);y.end(),this.shadows.count=_,this.shadows.instanceMatrix.needsUpdate=!0;let x=this.glow;if(x.begin(),this.trailT=(this.trailT||0)+e,this.trailT>.025){let e=this.trailT*40;this.trailT=0;for(let t of r.projectiles.active){let n=t.owner===`enemy`?0xff4a6a:Ld[t.skill]??0xffffff;t.skill===`meteor`?this.gp.emit(t.x,t.y,t.z,{n:30*e,kind:Hu.fire,color:9423615,speed:2,life:.7,size:2.2,spread:1.4,drag:2}):t.skill===`fire`?this.gp.emit(t.x,t.y,t.z,{n:5*e,kind:Hu.fire,color:n,speed:.8,up:.8,life:.4,size:.7,spread:t.size*.6,drag:2}):t.owner===`enemy`?this.gp.emit(t.x,t.y,t.z,{n:2*e,kind:Hu.glow,color:n,speed:.4,life:.3,size:.5,spread:.2}):this.gp.emit(t.x,t.y,t.z,{n:2*e,kind:Hu.glow,color:n,speed:.6,life:.35,size:.45,spread:t.size*.5})}}for(let t=this.burns.length-1;t>=0;t--){let n=this.burns[t];r.time>n.until?this.burns.splice(t,1):this.gp.burn(n.x,n.z,n.r,n.color,n.rate,e,{height:n.height,size:n.size})}let S=this.sfx;S.begin();for(let e of r.projectiles.active){let t=Ld[e.skill]??0xffffff;if(S.ready&&(e.owner===`enemy`?S.push(e.x,e.y,e.z,e.size*2.6,e.size*2.6,sd.enemyshot,h*3):e.skill===`fire`?S.push(e.x,e.y,e.z,e.size*3,e.size*3,sd.spiritfire,h*2):e.skill===`wind`?S.push(e.x,e.y,e.z,e.size*3.4,e.size*3.4,sd.windblade):e.skill===`rift_wave`?S.push(e.x,e.y,e.z,e.size*3.4,e.size*3.4,sd.rift):e.skill===`meteor`?S.push(e.x,e.y,e.z,7,7,sd.meteor):e.skill===`booger`?S.push(e.x,e.y,e.z,e.size*2.6,e.size*2.6,sd.booger,h*4):e.skill===`lance`&&(S.push(e.x,e.y,e.z,1.8,3,sd.lance),S.push(e.x-e.vx*.025,e.y,e.z-e.vz*.025,1.4,2.4,sd.lance,0,.5))),e.skill===`wind`||e.skill===`rift_wave`){let n=e.size*2,r=-e.vz,i=e.vx,a=Math.hypot(r,i)||1;for(let o=0;o<5;o++){let s=(o/4-.5)*n;x.push(e.x+r/a*s,e.y,e.z+i/a*s,1.2,t)}}else if(e.skill===`lance`)for(let n=0;n<6;n++)x.push(e.x-e.vx*.008*n,e.y,e.z-e.vz*.008*n,1.4-n*.15,t);else if(e.skill===`arrow`)for(let n=0;n<4;n++)x.push(e.x-e.vx*.006*n,e.y,e.z-e.vz*.006*n,e.full?1.2:.6,t);else e.skill===`meteor`?x.push(e.x,e.y,e.z,10,t):x.push(e.x,e.y,e.z,e.size*(e.owner===`enemy`?2.2:2.6),t)}for(let e of r.weapons.values())if(e.card.weapon.behavior===`orbit`&&e.positions)for(let t of e.positions)x.push(t.x,1.2,t.z,(e.stats.size||.7)*2.4,Ld.orbit_orbs);let C=this.gemMesh,w=0;this.chests.length=0;for(let e of r.gems.active){if(e.kind===`chest`){this.chests.push(e);continue}let t=Math.hypot(e.x-i.x,e.z-i.z);e.kind===`level`&&x.push(e.x,.9,e.z,3,0xffe27a);let n=(e.kind===`level`?2.2:e.big?2:.8+Math.min(1.5,e.value*.15))*Math.min(1,Math.max(.25,(t-.6)/3));m.makeRotationY(h*3+e.id),m.scale(new H(n,n*1.3,n)),m.setPosition(e.x,.45+Math.sin(h*4+e.id)*.12,e.z),C.setMatrixAt(w,m),C.setColorAt(w++,Bd[e.kind]||(e.value>=10?Bd.big:Bd.xp))}C.count=w,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0);let T=this.chests[0];if(this.chestMesh.visible=!!T,this.bigChest?.visible){this.bigChestT+=e;let t=Math.min(1,this.bigChestT/.6),n=this.bigChest.userData.lid;n.rotation.x=-t*1.9,this.bigChest.rotation.y=Math.atan2(i.x-this.bigChest.position.x,i.z-this.bigChest.position.z),Math.random()<.7&&this.fx.particles.burst(this.bigChest.position.x,1.6,this.bigChest.position.z,Math.random()<.5?0xffd36b:0xff9ae0,2,2.5,1.2,.7,-2),x.push(this.bigChest.position.x,1.8,this.bigChest.position.z,6,0xffd36b)}T&&(this.chestMesh.material.color.set({bronze:0xb87333,silver:0xd8e0ec,gold:0xffc83a,boss:0xff6ad5}[T.quality]||0xd8a040),this.chestMesh.position.set(T.x,.5+Math.sin(h*3)*.1,T.z),this.chestMesh.rotation.y=h,x.push(T.x,1,T.z,4,0xffd36b)),x.end(),S.end(e);let E=[...r.weapons.values()].find(e=>e.card.weapon.behavior===`aura`);this.auraMesh.visible=!!E,E&&(this.auraMesh.position.set(i.x,.06,i.z),this.auraMesh.scale.setScalar(E.radius||3),this.auraMesh.material.opacity=.35+Math.sin(h*5)*.1);let D=r.zones.active.find(e=>e.kind===`altar`);this.altarMesh.visible=!!D,D&&(this.altarMesh.position.set(D.x,.6,D.z),this.altarMesh.rotation.y=h*.6),this.fx.update(e,a.position),this.proc.update(e),this.procN.update(e),this.debris.update(e),this.impact.update(e);for(let t=this.spawners.length-1;t>=0;t--){let n=this.spawners[t];if(n.once)r.time>=n.at&&(this.spawners.splice(t,1),n.once());else if(r.time>n.until)this.spawners.splice(t,1);else for(n.acc+=e;n.acc>=n.every;)n.acc-=n.every,n.fn()}this.gp.off=!!this.noBloom,this.gp.setGain(this.autoLow?f*.6:f),this.gp.setViewport(this.renderer.getSize(this.tmpV2||=new V).y,a.fov),this.gp.update(e),this.grade.amt=Math.max(0,this.grade.amt-e*.9),this.grade.flash=Math.max(0,this.grade.flash-e*2.5);for(let t=this.damageTexts.length-1;t>=0;t--){let n=this.damageTexts[t];n.t+=e,n.y+=e*1.6,n.t>.7&&this.damageTexts.splice(t,1)}this.present(a,n)}present(e,t={}){if(this.slowT=Math.max(0,(this.slowT||0)+(this.lastDt>.025?this.lastDt:-this.lastDt*.5)),this.slowT>3&&(this.autoLow=!0),t.bloom===!1||this.autoLow||this.noBloom){this.renderer.render(this.scene,e);return}let n=this.renderer.getSize(new V);this.composer||(this.composer=new Iu(this.renderer),this.renderPass=new Lu(this.scene,e),this.bloom=new zu(new V(n.x/2,n.y/2),.8,.4,.75),this.gradePass=new Nu(Fd),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new Vu),this.composer.addPass(this.gradePass)),this.composerSize&&this.composerSize.x===n.x&&this.composerSize.y===n.y||(this.composerSize=n.clone(),this.composer.setSize(n.x,n.y),this.bloom.setSize(n.x/2,n.y/2)),this.renderPass.camera=e;let r=this.gradePass.uniforms,i=this.grade||{amt:0,flash:0};i.color&&r.uTint.value.copy(i.color),r.uTintAmt.value=i.amt*this.fxk,r.uFlash.value=i.flash*this.fxk,this.bloom.strength=.8*Math.min(1,this.fxk+.2),this.composer.render()}info(){let e=this.renderer.info.render;return{calls:e.calls,triangles:e.triangles,particles:this.fx?.particles.alive??0}}};function Hd(e,t=`keyboard`,n=`mage`){if(e==null)return``;if(typeof e==`string`||e.text!=null&&e.speaker)return e;let r=e.byClass?.[n];return r==null?e[t]||e.keyboard||e.gesture||``:typeof r==`string`?r:r[t]||r.keyboard||r.gesture||``}var Ud=(e,t,n)=>`${e}:${t}:${n}`;function Wd(e,{classId:t,input:n,taught:r=[],max:i=2,moveMode:a=`proto`}){let o=e?.tutorials||{},s=[];return(o[t]||[]).forEach((e,r)=>s.push({key:Ud(t,n,r),line:e})),n===`gesture`&&o._move?.[a]&&s.splice(Math.min(1,s.length),0,{key:`all:gesture:move:${a}`,line:o._move[a]}),s.filter(e=>!r.includes(e.key)).slice(0,i).map(e=>({key:e.key,text:Hd(e.line,n,t)})).filter(e=>e.text)}function Gd(e,{classId:t,input:n,taught:r=[]}){return Object.entries(e?.tutorial_triggers?.[t]||{}).map(([e,r])=>({key:`${t}:${n}:${e}`,when:r.when,text:Hd(r.line,n,t),speaker:r.speaker})).filter(e=>e.text&&!r.includes(e.key))}function Kd(e,t,{input:n=`keyboard`,classId:r=`mage`,seen:i=!1,withTutorial:a=!1}={}){let o=e?.stages?.[t];return o?(i&&o.introShort?[o.introShort]:o.intro||[]).map(e=>Hd(e,n,r)).filter(Boolean).slice(0,a?2:3).map(e=>({text:e,hold:2.4})):[]}var qd=e=>e.map(e=>({text:e.text,hold:3.5,key:e.key}));function Jd(e,t,{input:n,classId:r,inGame:i=!1,firstClear:a=!0}={}){let o=(e?.stages?.[t]?.outro||[]).map(e=>Hd(e,n,r)).filter(Boolean);return i?a?o.slice(0,1):[]:o}function Yd(e,{stageId:t,firstClear:n,classId:r=`mage`}){return n&&t===e?.ending_stage?(e.ending||[]).map(e=>Hd(e,`keyboard`,r)).filter(Boolean):[]}function Xd(e,{lastCleared:t,newClass:n,seenTown:r=[],rand:i=Math.random,classId:a=`mage`,joined:o=[],greet:s=null}){let c=t||`_start`,l=e?.town?.[c],u=c===`_start`&&l?.byClass?.[a]?`_start:${a}`:c,d=Hd(l,`keyboard`,a),f=[];if(n&&e?.classes?.[n]?.unlock&&f.push(e.classes[n].unlock),d&&(!r.includes(u)||f.length)&&f.push(d),!f.length){let t=e=>e&&typeof e==`object`&&!e.prejoin&&(e.self||!e.keyboard&&!e.gesture&&e.byClass?.[a]),n=e=>!e?.prejoin||!o.includes(a),r=(e?.town?.repeat||[]).filter(e=>(!e?.party||e.party!==a&&o.includes(e.party))&&(!t(e)||o.includes(a))&&n(e)),c=s&&s!==a?r.filter(e=>e?.party===s).map(e=>Hd(e,`keyboard`,a)).filter(Boolean):[],l=r.map(e=>Hd(e,`keyboard`,a)).filter(Boolean),u=c.length?c:l;f.push(u.length?u[Math.floor(i()*u.length)]:d||``)}return{lines:f,markSeen:u}}var Zd=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>t[n]??`{${n}}`),Qd=(e,t)=>[...e.matchAll(/\{(\w+)\}/g)].every(([,e])=>t[e]!=null),$d=(e,t,n)=>{let r=e.length>1?e.filter(e=>e!==t):e;return r[Math.floor(n()*r.length)]||``},ef=[{text:`守關者只剩 {guardianHp}%，下次一口氣推過去！`,max:40},{text:`守關者還有 {guardianHp}%，先把小怪清乾淨再打它！`,min:41}];function tf(e,{chapter:t=0,vars:n={},last:r=``,rand:i=Math.random,classId:a}={}){let o=e?.defeat;if(!o)return``;if(Array.isArray(o))return $d(o,r,i);let s=(o.withVars||[]).map(e=>typeof e==`string`?{text:e}:e).filter(e=>Qd(e.text,n)&&(n.bossHp==null||(e.min??0)<=n.bossHp&&n.bossHp<=(e.max??100))),c=[].concat(o.byClass?.[a]||[]).filter(Boolean);if(n.guardianHp!=null&&n.bossHp==null){let e=(o.guardianVars?.length?o.guardianVars:ef).map(e=>typeof e==`string`?{text:e}:e).filter(e=>Qd(e.text,n)&&(e.min??0)<=n.guardianHp&&n.guardianHp<=(e.max??100));if(e.length){let t=Zd($d(e.map(e=>e.text),r,i),n);return c.length?`${t}\n${$d(c,``,i)}`:t}}if(s.length){let e=Zd($d(s.map(e=>e.text),r,i),n);return c.length?`${e}\n${$d(c,``,i)}`:e}return c.length&&i()<.5?$d(c,r,i):$d([o.byChapter?.[t],...o.any||[]].filter(Boolean),r,i)}function nf(e,t,{classId:n,joined:r=[],rand:i=Math.random}={}){let a=e?.party_lines?.[t];if(!a)return null;let o=r.filter(e=>e!==n&&a[e]);if(!o.length)return null;let s=o[Math.floor(i()*o.length)];return{speaker:e.classes?.[s]?.name||s,text:a[s]}}function rf(e,t,n,{endless:r=!1,classId:i}={}){if(n===`defeat`&&!r)return null;let a=e?.bosses?.[t]?.[n];if(!a)return null;a.byClass?.[i]&&(a=a.byClass[i]);let{byClass:o,...s}=typeof a==`string`?{text:a}:a;return{...s,priority:2.7,keep:!0}}function af(e,t,{duration:n,classId:r}={}){let i=e?.events?.[t];if(!i)return null;let a=typeof i==`string`?{text:i,priority:2}:{text:i.byClass?.[r]??i.text,priority:i.priority??2};return a.life=n?Math.max(4,n-5):10,a}var of=class e{constructor({gap:e=.7,wait:t={1:8,2:5,2.5:99,2.6:99,2.7:99,3:4},mergeMax:n=24}={}){Object.assign(this,{gap:e,wait:t,mergeMax:n,q:[],t:0,cooldown:0,showing:null,recent:new Map})}static dwell(e){let t=[...e.text].length+(e.speaker?[...e.speaker].length:0);return Math.min(e.sec?4.5:4,Math.max(e.sec||0,1.8,.16*t))}push(e){if(e?.text){if(e.dedupe){let t=this.recent.get(e.dedupe);if(t!=null&&this.t-t<(e.dedupeWindow??40)||this.q.some(t=>t.dedupe===e.dedupe))return}e.tag===`enrage`&&(this.q=this.q.filter(t=>t.tag!==`half`||t.boss!==e.boss)),this.q.push({priority:2,...e,at:this.t+(e.delay||0)})}}suspend(){if(!this.showing)return;let e=this.showing;this.showing=null;let t=e.priority<3&&!e.key&&this.t-e.shownAt>=1.5;e.left>.6&&!e.noResume&&!t&&this.q.unshift({...e,at:this.t,resumed:!0})}drop(e){let t=t=>t.tag===e||t.tag2===e;return this.q=this.q.filter(e=>!t(e)),this.showing&&t(this.showing)?(this.showing=null,!0):!1}expired(e){if(e.keep)return!1;let t=e.life??this.wait[e.priority]??5;return this.t-e.at>t}update(t,{blocked:n=!1,surge:r=!1,onlyDanger:i=!1}={}){if(this.t+=t,this.showing&&(this.showing.left-=t,this.showing.left<=0&&(this.onDone?.(this.showing),this.showing=null,this.cooldown=this.gap)),this.cooldown>0&&(this.cooldown-=t),this.q=this.q.filter(e=>!this.expired(e)),n)return null;let a=this.q.filter(e=>e.at<=this.t&&!(r&&e.priority<=1)&&!(i&&e.priority<3));if(!a.length)return null;a.sort((e,t)=>t.priority-e.priority||+!!t.resumed-!!e.resumed||e.at-t.at);let o=a[0];if(o.priority<2.7&&this.q.some(e=>e.priority>=2.7&&e.priority<3&&e.at>this.t&&e.at-this.t<=1))return null;if(this.showing){if(o.priority>=3&&this.showing.priority>=3&&this.t-this.showing.shownAt<1.5&&[...this.showing.text].length+[...o.text].length<=this.mergeMax){this.q.splice(this.q.indexOf(o),1);let t=`${this.showing.text}　${o.text}`;return this.showing={...this.showing,text:t,shownAt:this.t,merged:(this.showing.merged||0)+1,left:e.dwell({text:t}),_k2:o._k},this.showing}let t=o.priority>=3&&this.showing.priority>=3&&this.t-this.showing.shownAt>=1.2;if(!(o.priority>=3&&this.showing.priority<3)&&!t)return null;this.suspend()}else if(this.cooldown>0&&o.priority<3)return null;if(this.q.splice(this.q.indexOf(o),1),o.priority<=2&&!o.resumed){let e=this.q.find(e=>e.priority<=2&&!e.speaker&&!e.resumed&&e.at<=this.t&&Math.abs(e.at-o.at)<.4&&[...e.text].length+[...o.text].length<=this.mergeMax);e&&(this.q.splice(this.q.indexOf(e),1),o={...o,text:`${o.text}　${e.text}`,sec:Math.max(o.sec||0,e.sec||0)||void 0,_k2:e._k,tag2:e.tag,noResume:o.noResume||e.noResume})}return this.showing={...o,shownAt:this.t,left:o.resumed?o.left:e.dwell(o)},o.dedupe&&!o.resumed&&this.recent.set(o.dedupe,this.t),this.cooldown=0,this.showing}},sf=(e,t=document)=>t.querySelector(e),cf=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,lf=class{constructor(e){this.root=e,e.innerHTML=`
      <div class="xpbar"><i></i><span class="lv">Lv 1</span></div>
      <div class="topline"><span class="timer">0:00</span><span class="kills">💀 0</span></div>
      <div class="hp"><div class="bar"><i></i></div><span class="txt"></span></div>
      <div class="boss hidden"><div class="name"></div><div class="bar"><i></i></div></div>
      <div class="skills"></div>
      <div class="energy hidden"><div class="bar"><i></i></div><span><em class="ultname">☄️ 隕石</em> <b></b></span></div>
      <div class="splash"></div>
      <div class="toast"></div>
      <div class="story"></div>
      <div class="picked"></div>
      <div class="hurt"></div>
      <div class="danger"><span>⚠ 離開紅圈！</span></div>
      <div class="blink"></div>
      <div class="dodgev"></div>
      <canvas class="overlay"></canvas>
      <div class="crosshair"></div>`,this.el={xp:sf(`.xpbar i`,e),lv:sf(`.xpbar .lv`,e),timer:sf(`.timer`,e),kills:sf(`.kills`,e),hp:sf(`.hp .bar i`,e),hpTxt:sf(`.hp .txt`,e),boss:sf(`.boss`,e),bossName:sf(`.boss .name`,e),bossBar:sf(`.boss .bar i`,e),skills:sf(`.skills`,e),energy:sf(`.energy`,e),energyBar:sf(`.energy .bar i`,e),energyTxt:sf(`.energy b`,e),splash:sf(`.splash`,e),story:sf(`.story`,e),toast:sf(`.toast`,e),hurt:sf(`.hurt`,e),overlay:sf(`.overlay`,e),cross:sf(`.crosshair`,e)},this.ctx=this.el.overlay.getContext(`2d`),this.last={},this.hurtA=0,this.hurtFrom=null,this.toastT=0,this.tq=new of,this.surgeUntil=0,addEventListener(`resize`,()=>this.resize()),this.resize()}resize(){this.el.overlay.width=innerWidth,this.el.overlay.height=innerHeight}setup(e,t={}){this.tq=new of,this.tq.onDone=e=>e.key&&this.onStoryDone?.(e.key),this.surgeUntil=0,this.triggers=[],this.wasFrozen=!1,this.sim=e,this.settings=t;let n=e.classDef.skills;this.el.skills.innerHTML=n.map((e,t)=>`<div class="sk" data-id="${e.id}"><div class="ic">${e.icon||`✦`}</div><div class="key">${e.key===`space`?`␣`:e.key&&e.key.length===1?e.key:[`click`,`hold`,`drag`].includes(e.key)?`🖱`:``}</div><div class="cd"></div><div class="nm">${e.name}</div></div>`).join(``),this.el.energy.classList.toggle(`hidden`,!n.some(e=>e.ultimate)),this.skillEls=new Map([...this.el.skills.children].map(e=>[e.dataset.id,{root:e,cd:e.querySelector(`.cd`)}])),this.last={};let r=e.bus;r.on(`player:hurt`,e=>{this.hurtA=.8*(this.settings.hurtVignette??1),this.hurtFrom=e.fromX==null?null:{x:e.fromX,z:e.fromZ}});let i=e.data?.story;r.on(`boss:spawn`,t=>{let n=nf(i,t.enemy,{classId:e.classId,joined:this.partyJoined||[]});n&&this.tq.push({...n,delay:6,priority:2,life:12})}),r.on(`boss:spawn`,t=>{this.tq.drop(`preboss`),this.tq.suspend();let n=rf(i,t.enemy,`spawn`,{classId:e.classId});n&&this.tq.push({...n,delay:2.2})}),r.on(`boss:defeated`,()=>{this.dropToast(`enrage`),this.dropToast(`half`)}),r.on(`boss:half`,t=>{let n=rf(i,t.enemy,`half`,{classId:e.classId});n&&this.tq.push({...n,tag:`half`,boss:t.id})}),r.on(`boss:enrage`,t=>{this.splash(`魔王狂暴了！`,`#ff4a4a`);let n=e.enemies?.active?.find?.(e=>e.id===t.id),r=n&&rf(i,n.type||n.def?.id,`enrage`,{classId:e.classId});r&&this.tq.push({...r,delay:1.2,tag:`enrage`,boss:t.id})}),r.on(`boss:spawn`,e=>{this.el.toast.classList.remove(`show`),this.toastT=0,this.splash(`${e.name} 出現了！`,`#ff6a6a`,`boss`),this.root.classList.add(`boss-intro`),setTimeout(()=>this.root.classList.remove(`boss-intro`),2600)}),r.on(`elite:spawn`,e=>/^treasure_imp/.test(e.enemy)?this.tq.push({text:`💰 ${e.name}！打倒它掉寶箱`,life:15}):this.toast(`⚠️ 精英：${String(e.name).replace(/^精英[·・]/,``)}`,void 0,3)),r.on(`chest:open`,e=>{let t=new Map;for(let n of e.upgrades||[]){let e=t.get(n.id);e?e.to=n.level:t.set(n.id,{u:n,from:n.level-1,to:n.level})}let n=[...t.values()].map(({u:e,from:t,to:n})=>`${e.card?.icon||``}${e.card?.name||e.id} Lv${t}→${n}`).join(`、`),r={bronze:`🟫 銅寶箱`,silver:`⬜ 銀寶箱`,gold:`🟨 金寶箱`,boss:`👑 魔王大寶箱`}[e.quality]||`🎁 寶箱`,i=e.merged>1?`${r} ×${e.merged}`:r,a=[e.evolution?`${e.evolution.icon} 進化！${e.evolution.name}`:``,n?`升級 ${n}`:``,e.item?`裝備：${e.item.name}`:``,`+${e.gold} 金幣`].filter(Boolean).join(`　`);e.quality===`boss`?setTimeout(()=>this.chestBanner(i,a),1800):!e.evolution&&!n&&!e.item?this.tq.push({text:`${r}｜+${e.gold} 金幣`,sec:1.2,priority:1.5,life:3,noResume:!0}):this.toast(`${i}｜${a}`,e.quality===`gold`?4:3,e.evolution?2.6:2,!0)}),r.on(`event:cleared`,e=>this.tq.push({text:`✅ ${e.name||`事件`}完成！掉落${{bronze:`銅`,silver:`銀`,gold:`金`}[e.quality]||``}寶箱`,sec:3,life:20})),r.on(`chest:upgraded`,e=>{e.reason===`overflow`&&this.toast(`🎁 滿溢之力累積：寶箱升級成${{silver:`銀`,gold:`金`}[e.quality]||`金（+1 次升級）`}寶箱`,2)}),r.on(`reward:overflow`,e=>{let t=performance.now();t-(this._ovT||0)<4e3||(this._ovT=t,this.toast(`💪 ${e.toast||`滿溢之力`}（累計 +${Math.round(e.total*100)}%）`,1.6))}),r.on(`reward:guarantee`,()=>this.toast(`✨ 升級球出現了！`,2)),r.on(`boss:fatigue`,e=>e.text&&this.splash(e.text,`#ffd84a`)),r.on(`boss:summon`,()=>this.tq.push({text:`👑 魔王召喚了手下！`,sec:1.8,dedupe:`summon`,delay:this.root.classList.contains(`boss-intro`)?1.6:0})),r.on(`event:spawn`,t=>{let n=af(i,t.kind,{duration:t.duration??{altar:40,merchant:25}[t.kind],classId:e.classId});n?this.tq.push({...n,text:`${n.priority>=3?`❗`:`✨`} ${n.text}`}):t.kind===`altar`?this.toast(`✨ 前方出現回復祭壇`,void 0,1):t.name&&this.toast(`❗ ${t.name}${t.desc&&!t.fallback?`：${t.desc}`:``}`,3.2)}),r.on(`reward:phase`,e=>{if(e.reward===`boss_chest_bonus`){let t=(e.upgrades||[]).map(e=>`${e.card?.icon||``}${e.card?.name||e.id} Lv${e.level}`).join(`、`);this.toast(`👑 魔王寶箱 +${e.n}${t?`｜${t}`:``}`,3,2.4,!0)}else e.reward===`level_orb`&&this.toast(`✨ 魔王掉落升級球！`,2.5)}),r.on(`wave:surge`,t=>{this.surgeUntil=(e.time||0)+(t?.duration||(t?.mini?5:12))}),r.on(`wave:surge`,e=>this.toast(e?.mini?`⚠️ 一群怪物從前方衝過來！`:`⚠️ 怪物大舉湧來！`,2.5,3)),r.on(`event:chest`,e=>e.reason===`first`&&this.toast(`🎁 前方出現寶箱！`,2.5)),r.on(`event:chest`,e=>e.reason===`pre_boss`&&this.tq.push({text:`🎁 前方出現寶箱——魔王就要來了`,sec:3,tag:`preboss`,noResume:!0})),r.on(`event:altar`,e=>this.tq.push({text:`💚 祭壇回復 ${e.heal} 生命`,life:12})),r.on(`skill:notready`,e=>{let t=this.skillEls.get(e.skill);t&&(t.root.classList.remove(`deny`),t.root.offsetWidth,t.root.classList.add(`deny`))}),r.on(`skill:cast`,e=>{let t=this.ultKey;t&&t.endsWith(`:${e.skill}`)&&(this.tq.drop(`tut_ult`),this.triggers=(this.triggers||[]).filter(e=>e.key!==t),this.onStoryDone?.(t),this.ultKey=null)}),r.on(`game:resume`,()=>this.extendStory()),r.on(`skill:cast`,e=>{let t=this.skillEls.get(e.skill);t&&(t.root.classList.remove(`fire`),t.root.offsetWidth,t.root.classList.add(`fire`))}),r.on(`boss:defeated`,e=>this.splash(`擊敗 ${e.name||`魔王`}！`,`#ffd36b`)),r.on(`player:revive`,()=>this.splash(`不死鳥！復活`,`#ffb84a`)),r.on(`player:dodge`,()=>{let e=this.root.querySelector(`.dodgev`);e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`)})}chestBanner(e,t){let n=this.root.querySelector(`.chestbanner`);n||(n=document.createElement(`div`),n.className=`chestbanner`,this.root.appendChild(n)),n.innerHTML=`<div class="h">${e}</div><div class="b">${t.replace(/[&<>]/g,``)}</div>`,n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`)}setSelected(e){for(let[t,n]of this.skillEls||[])n.root.classList.toggle(`sel`,t===e)}splash(e,t=`#fff`,n=``){let r=this.el.splash;r.textContent=e,r.style.color=t,r.classList.remove(`go`,`boss`),r.offsetWidth,r.classList.add(`go`),n&&r.classList.add(n)}setChoosing(e){this.choosing=!!e,this.root.classList.toggle(`choosing`,this.choosing),e?(this.el.toast.classList.remove(`show`),this.toastT=0,this.tq?.suspend()):this.extendStory()}picked(e,t){let n=this.root.querySelector(`.picked`);n&&(n.textContent=`已選：${e.icon||``} ${e.name}${e.maxLevel>1?` Lv ${t}`:``}`,n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`))}storyLines(e=[],t=1.6,n=1.2){this.storyQ=[],this.storyT=0,this.el.story.innerHTML=``,this.lastStory=``,this.appendStory(e,t,n)}appendStory(e=[],t=2.4,n=null){if(!e.length)return;let r=this.storyQ||=[],i=r[r.length-1];i&&(i.until-=i.tail||0,i.tail=0);let a=n??Math.max((this.storyT||0)+.3,i?i.until+.15:0);e.forEach((n,i)=>{let o=typeof n==`string`?n:n.text,s=typeof n==`string`?t:n.hold??t,c=i===e.length-1?1.2:0;r.push({t:o,at:a,until:a+s-.15+c,tail:c,key:n?.key,onStart:n?.onStart}),a+=s})}tickStory(e){if(!this.storyQ)return;if(!this.storyQ.length){this.storyQ=null;return}this.storyT+=e;let t=``;for(let e of this.storyQ)this.storyT>=e.at&&this.storyT<e.until&&(t+=`<div>${e.t.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e])}</div>`),!e.done&&this.storyT>=e.until&&(e.done=!0,e.key&&this.onStoryDone?.(e.key)),!e.started&&this.storyT>=e.at&&(e.started=!0,e.onStart&&e.onStart());t!==this.lastStory&&(this.lastStory=t,this.el.story.innerHTML=t),this.storyT>this.storyQ[this.storyQ.length-1].until&&(this.storyQ=null,this.el.story.innerHTML=``,this.lastStory=``)}extendStory(e=1.5){let t=this.storyQ;if(!t)return;let n=t.findIndex(e=>this.storyT>=e.at&&this.storyT<e.until);if(n<0)return;let r=e-(t[n].until-this.storyT);if(r>0)for(let e=n;e<t.length;e++)e>n&&(t[e].at+=r),t[e].until+=r}setTriggers(e=[]){this.triggers=e,this.ultKey=e.find(e=>e.when===`energy_ready`)?.key||null}blink(){let e=this.root.querySelector(`.blink`);e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`)}toast(e,t,n=2,r=!1){this.tq?.push({text:e,sec:t,priority:n,keep:r})}dropToast(e){this.tq?.drop(e)&&(this.el.toast.classList.remove(`show`),this.toastT=0)}notice(e,t=4){this.tq?.push({text:e,sec:t,priority:3,keep:!0})}showToastItem(e){let t=e=>e.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]);this.el.toast.innerHTML=(e.speaker?`<small class="spk">${t(e.speaker)}</small>`:``)+t(e.text),this.el.toast.classList.add(`show`),this.toastT=e.left}update(e,t,n,r=e){let i=this.sim.snapshot(),a=this.last,o=this.el,s=(e,t,n)=>{a[e]!==t&&(a[e]=t,n(t))};s(`xp`,Math.round(i.xp/i.xpNext*200),e=>o.xp.style.width=`${e/2}%`),s(`lv`,i.level,e=>o.lv.textContent=`Lv ${e}`),s(`time`,Math.floor(i.time),()=>o.timer.textContent=cf(i.time)),s(`kills`,i.kills,e=>o.kills.textContent=`💀 ${e}`),s(`hp`,Math.ceil(i.hp)*1e3+Math.ceil(i.shield||0),()=>{let e=Math.ceil(i.hp),t=Math.ceil(i.shield||0);o.hp.style.width=`${Math.max(0,e/i.maxHp*100)}%`,o.hpTxt.textContent=`${Math.max(0,e)} / ${i.maxHp}${t>0?`  🛡${t}`:``}`,o.hp.parentElement.classList.toggle(`low`,e<i.maxHp*.3)}),s(`energy`,`${i.energy}|${this.getInput?.()}`,()=>{let e=i.energy;{o.energyBar.style.width=`${e/i.energyMax*100}%`;let t=[...this.sim?.skills?.values?.()||[]].find(e=>e.def?.ultimate||e.stats?.energy),n=t?.def?.name||t?.name||`隕石`,r=this.sim?.classDef?.id===`mage`,a=this.root?.querySelector?.(`.ultname`);a&&(a.textContent=`${t?.def?.icon||`✨`} ${n}`),o.energyTxt.textContent=e>=i.energyMax?this.getInput?.()===`gesture`?r?`✌️→✊ 握 2.5 秒＝隕石！`:`✊ 握拳 2.5 秒＝${n}！`:`空白鍵施放！`:`${Math.floor(e)}/${i.energyMax}`,o.energy.classList.toggle(`full`,e>=i.energyMax)}});for(let[e,t]of Object.entries(i.cooldowns)){let n=this.skillEls.get(e);if(!n)continue;let r=t.max?Math.min(1,t.cd/t.max):0,i=Math.round(r*20);n.q!==i&&(n.q=i,n.cd.style.height=`${r*100}%`,n.root.classList.toggle(`ready`,i===0))}if(o.boss.classList.toggle(`hidden`,!i.boss),i.boss){let e=i.boss.def.enrage_after,t=e?Math.ceil(e-i.boss.age):null;s(`bossName`,`${i.boss.def.name}|${i.boss.enraged?`E`:t}`,()=>o.bossName.textContent=`${i.boss.def.name}${i.boss.enraged?`　🔥 狂暴中`:t!=null&&t<=60?`　狂暴倒數 ${t} 秒`:``}`),o.bossBar.style.width=`${Math.max(0,i.boss.hp/i.boss.maxHp*100)}%`}let c=this.sim.zones.active.find(e=>e.kind===`defend`&&!e.done);s(`defend`,c?`${Math.floor(c.prog)}|${c.inside}`:``,e=>{let t=this.root.querySelector(`.defend`);t||(t=document.createElement(`div`),t.className=`defend`,this.root.appendChild(t)),t.hidden=!e,e&&(t.innerHTML=`🔔 ${c.name||`守護據點`}　<b>${Math.floor(c.prog)} / ${c.need} 秒</b>${c.inside?``:`　<span>回到金色圈內！</span>`}<i style="width:${c.prog/c.need*100}%"></i>`)}),this.hurtA=Math.max(0,this.hurtA-e*1.6),o.hurt.style.opacity=this.hurtA.toFixed(2);let l=this.choosing||this.sim?.state!==`playing`;if(this.tickStory(l?0:r),this.triggers?.length&&!l){let e=this.sim.energyMax?.()??this.sim.skills?.get?.(`meteor`)?.stats?.energy;this.triggers=this.triggers.filter(t=>t.when===`energy_ready`&&e&&this.sim.player.energy>=e?(this.tq.push({text:t.text,speaker:t.speaker,sec:4.5,priority:2.5,keep:!0,key:t.key,tag:`tut_ult`}),!1):!0)}s(`shield`,!!this.sim.player.shield,e=>this.root.classList.toggle(`shielded`,e)),this.toastT>0&&(this.toastT-=l?0:r,this.toastT<=0&&o.toast.classList.remove(`show`));let u=this.choosing||this.sim?.state!==`playing`,d=this.tq?.update(u?0:r,{blocked:u||this.sim?.introHold>this.sim?.time,surge:(this.sim?.time||0)<this.surgeUntil,onlyDanger:!!this.storyQ});d&&this.showToastItem(d),n&&(o.cross.style.left=`${n.x*100}%`,o.cross.style.top=`${n.y*100}%`),this.drawOverlay(t)}dangerZone(){let e=this.sim,t=e.player,n=null;for(let r of e.zones.active)r.kind===`fire`?Math.hypot(t.x-r.x,t.z-r.z)<r.r+.3&&!n&&(n={x:r.x,z:r.z,left:99}):r.kind===`hazard`&&!r.fired&&r.delay>r.t&&Math.hypot(t.x-r.x,t.z-r.z)<r.r+.4&&(!n||r.delay-r.t<n.left)&&(n={x:r.x,z:r.z,left:r.delay-r.t});for(let r of e.enemies.active){if(r.state!==`fuse`)continue;let e=r.def.blast_radius??2.5;Math.hypot(t.x-r.x,t.z-r.z)<e+.5&&(!n||r.timer<n.left)&&(n={x:r.x,z:r.z,left:r.timer})}return n}drawOverlay(e){let t=this.ctx,n=innerWidth,r=innerHeight,i=this.sim,a=i.player;if(t.clearRect(0,0,n,r),this.choosing)return;t.textAlign=`center`,t.lineWidth=4,t.strokeStyle=`rgba(0,0,0,.7)`;let o=e.damageTexts.length>28?e.damageTexts.slice(-28):e.damageTexts,s=this.root.classList.contains(`boss-intro`)||(this.sim?.enemies?.active||[]).some(e=>e.boss&&(e.state===`windup`||e.state===`aim`));for(let n of o){let r=e.worldToScreen(n.x,n.y,n.z);if(!r.front)continue;t.globalAlpha=(1-n.t/.7)*(s?.5:1);let i=1+Math.max(0,(n.crit?.9:.4)-n.t*(n.crit?7:5));t.font=`800 ${Math.round((n.crit?30:20)*i)}px system-ui, sans-serif`,t.fillStyle=n.crit?`#ffe066`:`#fff`,t.strokeText(n.v,r.x,r.y),t.fillText(n.v,r.x,r.y)}t.globalAlpha=1;let c=-Math.sin(a.yaw),l=-Math.cos(a.yaw),u=[],d=null;for(let e of i.enemies.active){let t=e.x-a.x,n=e.z-a.z,r=Math.hypot(t,n)||.01,i=Math.atan2(t*-l+n*c,t*c+n*l),o=Math.abs(i)<.62&&r>2.2;if(e.boss){d={rel:i,d:r,inView:o};continue}if(o||r>14||e.state===`fuse`&&Math.abs(i)<.62)continue;let s=e.state===`windup`||e.state===`dash`?`dash`:e.state===`aim`?`shot`:e.state===`fuse`?`fuse`:`near`;u.push({rel:i,d:r,kind:s,elite:e.elite,score:14-r+(s===`near`?0:10)+(e.elite?6:0)})}u.sort((e,t)=>t.score-e.score);let f=(e,t=0)=>{let i=Math.sin(e),a=-Math.cos(e),o=n/2,s=r/2,c=i>0?(n-40-t-o)/i:i<0?(40+t-o)/i:1/0,l=a>0?(r-150-t-s)/a:a<0?(70+t-s)/a:1/0,u=Math.min(c,l);return[o+i*u,s+a*u]},p=e=>{let t=Math.sin(e),i=-Math.cos(e),a=n/2,o=r/2,s=t>0?(n-12-a)/t:t<0?(12-a)/t:1/0,c=i>0?(r-12-o)/i:i<0?(12-o)/i:1/0,l=Math.min(s,c);return[a+t*l,o+i*l]},m=performance.now()/1e3;for(let e of u.slice(0,3)){let[n,r]=f(e.rel,e.kind===`near`?0:14),i=e.kind!==`near`;if(!(!i||Math.sin(m*16)>-.3))continue;let a=i?30:11+Math.max(0,14-e.d)*.9;if(t.save(),t.translate(n,r),t.rotate(e.rel),t.globalAlpha=i?1:Math.min(1,.4+(14-e.d)/14*.5),t.strokeStyle=`rgba(0,0,0,.75)`,t.lineWidth=3,t.fillStyle=e.kind===`dash`?`#ffe14a`:e.kind===`shot`?`#7fd8ff`:e.kind===`fuse`?`#ff7a2a`:e.elite?`#ffa03a`:`#ff4a4a`,t.beginPath(),e.kind===`dash`)for(let e of[0,a*.7])t.moveTo(0,-a+e),t.lineTo(a*.8,-a*.2+e),t.lineTo(a*.4,-a*.2+e),t.lineTo(0,-a*.55+e),t.lineTo(-a*.4,-a*.2+e),t.lineTo(-a*.8,-a*.2+e),t.closePath();else if(e.kind===`shot`){t.arc(0,0,a*.6,0,Math.PI*2),t.fill(),t.stroke(),t.beginPath(),t.moveTo(0,-a),t.lineTo(0,a),t.moveTo(-a,0),t.lineTo(a,0),t.lineWidth=4,t.strokeStyle=`#fff`,t.stroke(),t.restore();continue}else if(e.kind===`fuse`){for(let e=0;e<16;e++){let n=e%2?a*.45:a*.95,r=e/16*Math.PI*2;e?t.lineTo(Math.sin(r)*n,-Math.cos(r)*n):t.moveTo(0,-n)}t.closePath()}else t.moveTo(0,-a),t.lineTo(a*.75,a*.45),t.lineTo(0,a*.15),t.lineTo(-a*.75,a*.45),t.closePath();t.fill(),t.stroke(),t.restore()}if(t.globalAlpha=1,d&&!d.inView){let[e,n]=f(d.rel,30),r=.6+.4*Math.sin(m*6);t.save(),t.lineCap=`round`,t.lineJoin=`round`,t.strokeStyle=`rgba(255,50,150,${.45+.4*r})`,t.lineWidth=22,t.shadowColor=`#ff3aa0`,t.shadowBlur=28,t.beginPath();for(let e=0;e<=16;e++){let[n,r]=p(d.rel+(e/16-.5)*.6);e?t.lineTo(n,r):t.moveTo(n,r)}t.stroke(),t.restore(),t.fillStyle=`rgba(30,0,20,.65)`,t.beginPath(),t.arc(e,n+6,40,0,Math.PI*2),t.fill(),t.font=`800 36px system-ui, sans-serif`,t.textAlign=`center`,t.fillStyle=`#fff`,t.fillText(`👑`,e,n+10),t.font=`800 18px system-ui, sans-serif`,t.lineWidth=4,t.strokeStyle=`rgba(0,0,0,.8)`;let a=d.d<3+(i.enemies.active.find(e=>e.boss)?.r||0)?`魔王就在身邊！`:`魔王 ${Math.round(d.d)}m`;t.strokeText(a,e,n+36),t.fillText(a,e,n+36)}let h=this.dangerZone();if(this.root.classList.toggle(`in-danger`,!!h),h){let e=a.x-h.x,i=a.z-h.z,o=Math.hypot(e,i),s=o>.05?e/o:c,u=o>.05?i/o:l,d=Math.atan2(s*-l+u*c,s*c+u*l),f=n/2+Math.sin(d)*120,p=r/2-Math.cos(d)*120;t.save(),t.translate(f,p),t.rotate(d),t.globalAlpha=.6+.4*Math.sin(m*18),t.fillStyle=`#ffb02a`,t.strokeStyle=`rgba(0,0,0,.8)`,t.lineWidth=4,t.beginPath(),t.moveTo(0,-34),t.lineTo(30.6,34*.1),t.lineTo(34*.35,34*.1),t.lineTo(34*.35,34),t.lineTo(-34*.35,34),t.lineTo(-34*.35,34*.1),t.lineTo(-30.6,34*.1),t.closePath(),t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}if(this.hurtA>0&&this.hurtFrom){let e=this.hurtFrom.x-a.x,i=this.hurtFrom.z-a.z,o=Math.atan2(e*-l+i*c,e*c+i*l),s=n/2+Math.sin(o)*n*.45,u=r/2-Math.cos(o)*r*.45,d=t.createRadialGradient(s,u,0,s,u,Math.min(n,r)*.4);d.addColorStop(0,`rgba(255,30,30,${this.hurtA*.8})`),d.addColorStop(1,`rgba(255,30,30,0)`),t.fillStyle=d,t.fillRect(0,0,n,r)}if(this.settings.showRadar!==!1){let e=n-70-16;t.fillStyle=`rgba(10,12,30,.55)`,t.beginPath(),t.arc(e,126,70,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=1.5,t.stroke(),t.fillStyle=`rgba(255,255,255,.12)`,t.beginPath(),t.moveTo(e,126),t.arc(e,126,70,-Math.PI/2-.6,-Math.PI/2+.6),t.fill();for(let n of i.enemies.active){let r=n.x-a.x,i=n.z-a.z;if(Math.hypot(r,i)>30)continue;let o=r*-l+i*c,s=r*c+i*l;t.fillStyle=n.boss?`#ff3aa0`:n.elite?`#ffb84a`:`#ff5a5a`,t.fillRect(e+o/30*70-2,126-s/30*70-2,n.boss||n.elite?6:3,n.boss||n.elite?6:3)}for(let n of i.zones.active)if(n.kind===`altar`){let r=n.x-a.x,i=n.z-a.z;t.fillStyle=`#9fffb0`,t.fillRect(e+(r*-l+i*c)/30*70-3,126-(r*c+i*l)/30*70-3,6,6)}for(let n of i.gems.active)if(n.kind===`chest`){let r=n.x-a.x,i=n.z-a.z;t.fillStyle=`#ffd36b`,t.fillRect(e+(r*-l+i*c)/30*70-3,126-(r*c+i*l)/30*70-3,6,6)}t.fillStyle=`#7fe3ff`,t.beginPath(),t.moveTo(e,120),t.lineTo(e+4,130),t.lineTo(e-4,130),t.fill()}this.riftPreview?.length>1&&(t.strokeStyle=`rgba(216,180,255,.9)`,t.lineWidth=6,t.shadowColor=`#d8b4ff`,t.shadowBlur=16,t.beginPath(),this.riftPreview.forEach((e,i)=>i?t.lineTo(e.x*n,e.y*r):t.moveTo(e.x*n,e.y*r)),t.stroke(),t.shadowBlur=0);{let e=!!this.riftPreview?.length;e!==this._aimCls&&(this._aimCls=e,this.root.classList.toggle(`aiming`,e))}if(this.ultCharge>0||(this._ultT0=0),this.ultCharge>0){let e=performance.now();this._ultT0||=e,t.save(),t.globalAlpha=Math.min(1,(e-this._ultT0)/250);let i=n/2,a=r*.5,o=this.ultCharge,s=(this.sim?.player.energy??0)>=(this.sim?.energyMax?.()??1);t.strokeStyle=s?`#ffb347`:`rgba(180,180,180,.8)`,t.lineWidth=6,t.shadowColor=`#ffb347`,t.shadowBlur=s?18:0,t.beginPath(),t.arc(i,a,60,-Math.PI/2,-Math.PI/2+Math.PI*2*o),t.stroke(),t.shadowBlur=0,t.fillStyle=`#fff`,t.font=`bold 15px sans-serif`,t.textAlign=`center`,t.fillText(s?`✊ 大招 ${Math.round(o*100)}%`:`✊ 能量還沒滿`,i,a-78),t.textAlign=`left`,t.restore()}let g=this.prayCharge;if(g&&(g.holy>0||g.lance>0||g.flash>0)){let e=n/2,i=r*.62,a=performance.now()/1e3;if(g.holy>0&&!(g.lance>0)&&(t.strokeStyle=`rgba(255,224,130,.9)`,t.lineWidth=4,t.shadowColor=`#ffe082`,t.shadowBlur=14,t.beginPath(),t.arc(e,i,34,-Math.PI/2,-Math.PI/2+Math.PI*2*g.holy),t.stroke(),t.shadowBlur=0),g.lance>0){let n=20+70*g.lance,r=g.waiting,o=r?.5+.5*Math.sin(a*14):1;t.strokeStyle=r?`rgba(140,200,255,${o})`:g.lance>=1?`#fff6c0`:`rgba(255,240,170,.95)`,t.lineWidth=6,t.shadowColor=r?`#8cc8ff`:`#fff1a8`,t.shadowBlur=18,t.beginPath(),t.moveTo(e,i+30),t.lineTo(e,i+30-n),t.stroke(),t.beginPath(),t.moveTo(e-10,i+42-n),t.lineTo(e,i+26-n),t.lineTo(e+10,i+42-n),t.stroke(),t.shadowBlur=0,t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=1,t.beginPath(),t.moveTo(e-14,i-40),t.lineTo(e+14,i-40),t.stroke()}g.flash>0&&(t.strokeStyle=`rgba(255,250,210,${g.flash})`,t.lineWidth=8,t.beginPath(),t.moveTo(e,i+30),t.lineTo(e,i-120*(1.2-g.flash)),t.stroke(),g.flash=Math.max(0,g.flash-.06))}if(this.chargePower>0&&this.aim){let e=40-this.chargePower*24;t.strokeStyle=this.chargePower>=1?`#ffd75a`:`rgba(255,255,255,.8)`,t.lineWidth=3,t.beginPath(),t.arc(this.aim.x*n,this.aim.y*r,e,0,Math.PI*2*this.chargePower),t.stroke()}}};function uf(e,t,n){let r=[];for(let[n,i]of Object.entries(e.talents||{})){let e=t.talents.get(n);if(e&&i)for(let t of e.perLevel||[])r.push({...t,value:t.value*i})}for(let i of Object.values(e.equipped||{})){if(!i)continue;let a=df(e.inventory.find(e=>e.uid===i),t);!a||a.class&&a.class!==n||r.push(...a.mods||[])}return r}function df(e,t){if(!e)return null;let n=t.equipment.items.get(e.id);return e.mods?{...n,...e}:n?{...n,...e,rarity:e.rarity??n.rarity??`common`}:null}function ff(e,t,n){let r=(n.equipment.slotList||[]).find(t=>t.id===e);return!!t&&(r?r.base===t.slot:e===t.slot)}var pf=0,mf=()=>`${Date.now().toString(36)}${(pf++).toString(36)}${Math.random().toString(36).slice(2,5)}`;function hf(e,t,n){let r={levelsGained:0,newUnlocks:[]};e.gold+=t.gold,e.accountXp+=t.accountXp;let i=n.progression.account_xp_curve||{base:100,add:40,growth:1.08};for(;e.accountXp>=pe(i,e.accountLevel);)e.accountXp-=pe(i,e.accountLevel),e.accountLevel++,e.talentPoints+=n.progression.talent_points_per_level??1,r.levelsGained++;r.autoEquipped=[];for(let i of t.loot||[]){let a=typeof i==`string`?{uid:mf(),id:i,new:!0}:{uid:mf(),...i,new:!0};e.inventory.push(a);let o=df(a,n);if(o&&(!o.class||o.class===t.classId)){let t=(n.equipment.slots||[]).find(t=>ff(t,o,n)&&!e.equipped[t]);t&&(e.equipped[t]=a.uid,r.autoEquipped.push(o.name))}}if(e.best=e.best||{},r.best=e.best[t.stage]||0,!t.victory&&t.time>r.best&&(e.best[t.stage]=Math.round(t.time)),r.firstClear=!1,e.stats.runs++,e.stats.kills+=t.kills,e.stats.playSeconds+=Math.round(t.time),t.victory){e.stats.wins++;let i=n.stages.get(t.stage);!e.unlockedStages.includes(t.stage)&&n.stages.has(t.stage)&&e.unlockedStages.push(t.stage),e.clearedStages.includes(t.stage)||(e.clearedStages.push(t.stage),r.firstClear=!0,r.firstClearGold=t.firstClearGold||0,e.gold+=r.firstClearGold);let a=[...i?.unlocks||[]];i?.next&&a.push(i.next);for(let e of n.classes.values())e.unlock===t.stage&&a.push(e.id);for(let t of a)n.classes.has(t)&&!e.unlockedClasses.includes(t)?(e.unlockedClasses.push(t),r.newUnlocks.push(t)):n.stages.has(t)&&!e.unlockedStages.includes(t)&&(e.unlockedStages.push(t),r.newUnlocks.push(t))}return e.history.unshift({at:Date.now(),...t,levelTimes:void 0}),e.history.length=Math.min(e.history.length,20),r}function gf(e,t,n){let r=t.talents.get(n);if(!r||(e.talents[n]||0)>=(r.maxLevel??10)||e.talentPoints<(r.cost??1))return!1;for(let[t,n]of Object.entries(r.requires||{}))if((e.talents[t]||0)<n)return!1;return!r.capstone||_f(e,t,r.branch)>=(t.talentRules?.capstone_requires_points_in_branch??15)}function _f(e,t,n){let r=0;for(let[i,a]of Object.entries(e.talents||{})){let e=t.talents.get(i);e&&e.branch===n&&!e.capstone&&(r+=a*(e.cost??1))}return r}function vf(e,t,n){if(!gf(e,t,n))return!1;let r=t.talents.get(n);return e.talents[n]=(e.talents[n]||0)+1,e.talentPoints-=r.cost??1,!0}function yf(e,t){let n=0;for(let[r,i]of Object.entries(e.talents))n+=i*(t.talents.get(r)?.cost??1);return e.talents={},e.talentPoints+=n,n}function bf(e,t,n){let r=df(e.inventory.find(e=>e.uid===n),t);if(!r)return!1;let i=(t.equipment.slots||[]).filter(e=>ff(e,r,t));if(!i.length)return!1;let a=i.find(t=>e.equipped[t]===n)||i.find(t=>!e.equipped[t])||i[0];for(let t of Object.keys(e.equipped))e.equipped[t]===n&&(e.equipped[t]=null);return e.equipped[a]=n,a}function xf(e,t){e.equipped[t]=null}var Sf=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},Q=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Cf={skill_mod:`招式強化`,auto:`自動技能`,stat:`屬性`,evolution:`進化`,fallback:`補給`},wf=class{constructor(e,{data:t,store:n,onStart:r}){this.root=e,this.data=t,this.store=n,this.onStart=r,this.layer=null}clear(){this.layer?.remove(),this.layer=null}mount(e){return this.clear(),this.layer=e,this.root.appendChild(e),e}showEnding(e,t){let n=e=>String(e).replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]),r=this.mount(Sf(`<div class="screen ending ui-block"><div class="lines">${e.map((e,t)=>`<p style="animation-delay:${(t*1.8).toFixed(1)}s">${n(e)}</p>`).join(``)}</div><div class="skip">按任意鍵或點一下顯示全部（也會自動繼續）</div></div>`)),i=!1,a=!1,o=()=>{i||(i=!0,clearTimeout(l),removeEventListener(`keydown`,c),r.removeEventListener(`pointerdown`,s),t())},s=()=>{i||(a?o():(a=!0,r.classList.add(`all`),clearTimeout(l),l=setTimeout(o,6e3),r.querySelector(`.skip`).textContent=`再按一下繼續`))},c=e=>{e.repeat||s()},l=setTimeout(o,e.length*1800+2500);setTimeout(()=>{i||(addEventListener(`keydown`,c),r.addEventListener(`pointerdown`,s))},800)}showTown(e={}){this.townOpts=e;let{gestureAvailable:t=!1,devUnlock:n=!1,dev:r=!1}=e,i=this.store.get(),a=this.data,o=[...a.classes.values()],s=e=>n||i.unlockedStages.includes(e.id)||e.id===`p_1`,c=[...a.stages.values()].filter(e=>(e.id!==`sandbox`||r)&&s(e)),l=[...a.stages.values()].find(e=>e.id!==`sandbox`&&!s(e));!i.unlockedClasses.includes(i.selectedClass)&&!n&&(i.selectedClass=`mage`);let u=pe(a.progression.account_xp_curve||{},i.accountLevel);this.stage&&c.some(e=>e.id===this.stage)||(this.stage=(c.find(e=>!i.clearedStages.includes(e.id))||c[c.length-1])?.id);let d=a.classes.get(i.selectedClass),f=[...a.stageOrder||[]].reverse().find(e=>i.clearedStages.includes(e)),p=e=>e&&typeof e==`object`,m=e.townLines||[],h=m.filter(e=>!p(e)&&!/「/.test(e)),g=m.filter(e=>p(e)||/「/.test(e)),_=a.story?.town?.[f||`_start`],v=m.length?h.join(`　`):typeof _==`string`?_:_?.byClass?.[i.selectedClass]||_?.keyboard||``,y=a.branches?.length?a.branches:[{id:`_`,name:`天賦`,nodes:[...a.talents.values()]}],b=a.talentRules?.capstone_requires_points_in_branch??15,x=e=>(a.equipment.rarities||[]).find(t=>t.id===e),S=new Set(Object.values(i.equipped).filter(Boolean)),C=this.townTab||`go`,w=a.stages.get(this.stage),T=e.campItems?.length>1?e.campItems[e.campItems.length-1]:null,E=this.mount(Sf(`<div class="screen town ui-block">
      <div class="edbox">
        <div class="edname">🥷 ${Q(a.story?.narrator||`老忍者・艾德`)}</div>
        ${v||!g.length?`<div class="edline">「${Q(v||`孩子，先暖暖身子吧。`)}」</div>`:``}${g.map(e=>p(e)?`<div class="edline told"><b class="spk">${Q(e.speaker)}</b> ${Q(e.text)}</div>`:`<div class="edline told">${Q(e)}</div>`).join(``)}
        ${T?`<div class="campnew">🏕️ 營地多了：${Q(T)}</div>`:``}
      </div>
      <div class="townpanel">
        <div class="tp-head"><h1>《👌👌👌》</h1>
          <div class="sub">冒險者等級 ${i.accountLevel}（${i.accountXp}/${u}）　💰 ${i.gold} <small class="dim">（村裡的商人還在路上）</small></div></div>
        <div class="tabs">${[[`go`,`⚔️ 出發`],[`talent`,`✨ 天賦${i.talentPoints?`<b class="dot">${i.talentPoints}</b>`:``}`],[`equip`,`🎒 裝備${i.inventory.some(e=>e.new)?`<b class="dot">!</b>`:``}`],[`set`,`⚙️ 設定`]].map(([e,t])=>`<button class="tab ${C===e?`on`:``}" data-tab="${e}">${t}</button>`).join(``)}</div>
        <div class="tp-body">
          <section class="pane ${C===`go`?``:`hide`}" data-pane="go">
            <h3>職業</h3>
            <div class="row classes">${o.map(e=>{let t=n||i.unlockedClasses.includes(e.id),r=!t&&a.stages.get(e.unlock),o=r?`通關第${[`序`,`一`,`二`,`三`,`終`][r.chapter??0]||r.chapter}章「${r.name}」`:``;return`<button class="pick ${i.selectedClass===e.id?`on`:``}" data-class="${e.id}" ${t?``:`disabled`} title="${t?``:`${Q(o)}解鎖`}"><img class="portrait" src="assets/classes/${e.id}.webp" alt="" onerror="this.remove()">${e.icon||``} ${Q(e.name)}${t?``:`<small class="lock">🔒 ${Q(o)}</small>`}</button>`}).join(``)}</div>
            <div class="desc">${Q(d?.desc||a.story?.classes?.[d?.id]?.bio||``)}</div>
            <h3>副本</h3>
            <div class="row stages">${c.map(e=>`<button class="pick ${this.stage===e.id?`on`:``}" data-stage="${e.id}">${Q(e.name)}${i.clearedStages.includes(e.id)?` ✓`:``}</button>`).join(``)}${l?`<button class="pick" disabled>🔒 ${Q(l.name)}</button>`:``}</div>
            ${w?.profile?`<div class="profile">🌊 本關節奏：${Q(w.profile)}</div>`:``}
            <div class="row go">
              <button class="primary" data-go="keyboard">⌨️ 開始（鍵盤滑鼠）</button>
              <button class="primary alt" data-go="gesture" ${t?``:`disabled title="手勢模組整合中"`}>📷 開始（攝影機手勢）</button>
            </div>
            <div class="help">WASD 移動　右鍵拖曳轉向（Q/E 也可）　按住左鍵往準心連續施法　1–4 切換並施放招式　空白鍵大招　Shift 閃避　Esc 暫停　升級時按 1／2／3 選卡${{priest:`　牧師：左鍵聖光環、右鍵點一下聖光矛`,sword:`　魔劍士：按住左鍵拖曳劃出裂縫，放開就斬`,archer:`　弓箭手：按住左鍵蓄力，放開射箭`,rogue:`　飛賊：左鍵彈鼻屎炸彈`}[i.selectedClass]||``}</div>
            ${r?`<div class="help"><a href="./legacy/" target="_blank">開啟舊版原型（手勢魔法 v9）</a></div>`:``}
          </section>
          <section class="pane ${C===`equip`?``:`hide`}" data-pane="equip">
            <h3>裝備</h3>
            <div class="equip">${(a.equipment.slotList||[]).map(e=>{let t=df(i.inventory.find(t=>t.uid===i.equipped[e.id]),a),n=t&&x(t.rarity);return`<div class="slot"><small class="dim">${Q(e.name)}</small> ${t?`<span style="color:${n?.color||`#ddd`}">${Q(t.name)}</span> <small class="dim">${Q(k(t.mods||[]))}</small> <button class="mini" data-unequip="${e.id}">卸下</button>`:`<span class="dim">—</span>`}</div>`}).join(``)}</div>
            ${(()=>{let e=[[`weapon`,`⚔️ 武器`],[`armor`,`🛡️ 防具`],[`accessory`,`💍 飾品`]],t=i.inventory.filter(e=>!S.has(e.uid)).map(e=>({i:e,it:df(e,a)})).filter(e=>e.it);if(!t.length)return`<div class="inv"><span class="dim">打倒精英怪、開寶箱就有機會拿到裝備</span></div>`;let n=t.find(e=>e.i.uid===this.equipSel),r=({i:e,it:t})=>{let r=x(t.rarity);return`<button class="item ${t.class&&t.class!==i.selectedClass?`wrong`:``} ${n?.i.uid===e.uid?`sel`:``}" style="border-color:${r?.color||`#888`};color:${r?.color||`#ddd`}" data-pick="${e.uid}">${e.new?`<b class="newtag">NEW</b> `:``}${Q(t.name)}</button>`},o=e.map(([e,n])=>{let i=t.filter(t=>(t.it.slot===`accessory`||t.it.slot===`ring`?`accessory`:t.it.slot)===e);return`<div class="invgroup"><small class="dim">${n}（${i.length}）</small><div class="inv">${i.map(r).join(``)||`<span class="dim">—</span>`}</div></div>`}).join(``),s=`<div class="itemdetail dim">點一件裝備，先看能力值再決定要不要裝上</div>`;if(n){let e=n.it,t=x(e.rarity),r=e.class&&e.class!==i.selectedClass,o=(a.equipment.slotList||[]).find(t=>t.base===e.slot)?.id,c=df(i.inventory.find(e=>e.uid===i.equipped[o]),a);s=`<div class="itemdetail"><b style="color:${t?.color||`#ddd`}">${Q(e.name)}</b> <small class="dim">${Q(t?.name||``)}・${Q(e.slot_name||e.slot)}${e.class?`・${Q(a.classes.get(e.class)?.name||e.class)}專用`:``}</small>
                  ${e.desc?`<div class="dim">${Q(e.desc)}</div>`:``}
                  <div class="mods">${Q(k(e.mods||[])||`（無額外能力）`)}</div>
                  ${c?`<div class="dim">目前裝備：${Q(c.name)}（${Q(k(c.mods||[])||`無`)}）</div>`:`<div class="dim">這個欄位目前是空的</div>`}
                  ${r?`<div class="warn">⚠️ 不是目前職業的專用武器，裝上不會生效</div>`:``}
                  <button class="mini go" data-equip="${n.i.uid}">裝備</button></div>`}return o+s})()}
          </section>
          <section class="pane ${C===`talent`?``:`hide`}" data-pane="talent">
            <h3>天賦 <small>剩餘 ${i.talentPoints} 點</small> <button class="mini" data-respec>免費洗點</button></h3>
            <div class="talents">${y.map(e=>{let t=_f(i,a,e.id);return`<div class="branch"><div class="bname">${Q(e.name)} <small class="dim">已投入 ${t}</small></div>${(e.nodes||[]).map(e=>{let n=a.talents.get(e.id)||e,r=i.talents[n.id]||0,o=n.capstone&&t<b?`<small class="lock">需此分支 ${b} 點</small>`:``;return`<div class="tal ${n.capstone?`cap`:``}"><span>${Q(n.name)} <small>${r}/${n.maxLevel??10}</small> ${o}<br><small class="dim">${Q(n.desc)}</small></span><button class="mini" data-talent="${n.id}" ${gf(i,a,n.id)?``:`disabled`}>＋</button></div>`}).join(``)}</div>`}).join(``)||`<div class="dim">（尚無天賦）</div>`}</div>
          </section>
          <section class="pane ${C===`set`?``:`hide`}" data-pane="set"><h3>舒適度設定</h3>${this.settingsHtml()}</section>
        </div>
      </div></div>`));this.bindSettings(E);let D=()=>this.showTown(this.townOpts);i.inventory.some(e=>e.new)&&this.store.update(e=>e.inventory.forEach(e=>{e.new=!1})),E.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&!t.disabled&&(t.dataset.tab?(this.townTab=t.dataset.tab,D()):t.dataset.class?(this.store.update(e=>e.selectedClass=t.dataset.class),this.townOpts?.townLinesFor&&(this.townOpts={...this.townOpts,townLines:this.townOpts.townLinesFor(t.dataset.class)}),D()):t.dataset.stage?(this.stage=t.dataset.stage,D()):t.dataset.go?this.onStart({classId:this.store.get().selectedClass,stageId:this.stage,input:t.dataset.go}):t.dataset.talent?(this.store.update(e=>vf(e,a,t.dataset.talent)),D()):t.hasAttribute(`data-respec`)?(this.store.update(e=>yf(e,a)),D()):t.dataset.pick?(this.equipSel=t.dataset.pick,this.store.update(e=>{let n=e.inventory.find(e=>e.uid===t.dataset.pick);n&&(n.new=!1)}),D()):t.dataset.equip?(this.store.update(e=>bf(e,a,t.dataset.equip)),this.equipSel=null,D()):t.dataset.unequip&&(this.store.update(e=>xf(e,t.dataset.unequip)),D()))})}showLevelUp(e,t,n,r=0,{lockMs:i=600,input:a=`keyboard`,data:o=this.data,rerolls:s=0,onReroll:c,classId:l}={}){let u=new Map((n||[]).map(e=>[e.id,e.level])),d=[...o.cards.values()].filter(e=>e.type===`evolution`&&(!e.class||e.class===l)),f=e=>e.from??e.level-(e.steps||1),p=e=>e.card.type===`fallback`||e.card.type===`evolution`?e.card.desc||``:f(e)>0?M(e.card,f(e),e.level)||e.card.desc||``:e.card.desc||M(e.card,0,e.level),m=e=>f(e)===0&&e.card.desc&&e.card.levels?.length?M(e.card,0,e.level):``,h={rare:`稀有・直升 2 級`,epic:`史詩・直升 3 級`},g=e=>{let t=d.find(t=>(t.requires||[]).some(t=>t.id===e.card.id));if(!t)return``;let n=t.requires.map(t=>{let n=o.cards.get(t.id),r=t.id===e.card.id?e.level:u.get(t.id)||0;return`${n?.name||t.id} ${Math.min(r,t.level)}/${t.level}`}).join(`＋`);return`<div class="evo">🔮 進化素材 → ${Q(t.name)}<br><small>${Q(n)}，再開寶箱即可進化</small></div>`},_=a===`gesture`?`按 1／2／3、點擊，或左手比 1／2／3 根手指停 1 秒`:`按 1／2／3 或點擊卡片`,v=this.mount(Sf(`<div class="screen levelup ui-block">
      <div class="title">升級！選一張卡${r>0?`<span class="pending">還有 ${r} 次升級</span>`:``} <small>${_}</small></div>
      <div class="cards">${e.options.map((e,t)=>`
        <button class="cardpick t-${e.card.type} r-${e.rarity||`common`} locked" data-i="${t+1}">
          ${h[e.rarity]?`<div class="rar">${h[e.rarity]}</div>`:``}
          <div class="num">${t+1}</div><div class="ic">${e.card.icon||`✦`}</div>
          <div class="nm">${Q(e.card.name)}</div>
          <div class="ty">${Cf[e.card.type]||``}${e.card.maxLevel>1?`　Lv ${f(e)>0?`${f(e)} → `:``}${e.level}/${e.card.maxLevel}`:``}${f(e)===0&&e.card.type!==`fallback`?`　<b class="new">NEW</b>`:``}</div>
          <div class="ds">${Q(p(e))}</div>
          ${m(e)?`<div class="nums">${Q(m(e))}</div>`:``}
          ${g(e)}
          <div class="hold"><i style="animation-duration:${i}ms"></i></div>
        </button>`).join(``)}</div>
      <div class="lvfoot">
        <div class="owned"><small>目前構築</small>${(n||[]).map(e=>`<span title="${Q(e.card?.name)} Lv ${e.level}">${e.card?.icon||`✦`}<sub>${e.level}</sub></span>`).join(``)||`<small class="dim">（還沒有）</small>`}</div>
        ${c?`<button class="reroll" data-reroll ${s>0?``:`disabled`}>🎲 重抽（R）<b>${s}</b></button>`:``}
      </div>
    </div>`)),y=performance.now();return setTimeout(()=>v.querySelectorAll(`.cardpick`).forEach(e=>e.classList.remove(`locked`)),i),v.addEventListener(`click`,e=>{if(e.target.closest(`[data-reroll]`)){performance.now()-y>i&&c?.();return}let n=e.target.closest(`[data-i]`);n&&performance.now()-y>i&&t(Number(n.dataset.i))}),v}setChooseProgress(e,t){this.layer?.querySelectorAll(`.cardpick`).forEach(n=>{let r=Number(n.dataset.i)===e;n.classList.toggle(`hover`,r),n.querySelector(`.hold i`).style.width=r?`${t*100}%`:`0`})}settingsHtml(){let e=this.store.get().settings,t=(t,n,r,i,a,o=e=>e)=>`<label class="set"><span>${n}</span><input type="range" data-set="${t}" min="${r}" max="${i}" step="${a}" value="${e[t]}"><b>${o(e[t])}</b></label>`,n=(t,n)=>`<label class="set"><span>${n}</span><input type="checkbox" data-set="${t}" ${e[t]===!1?``:`checked`}></label>`;return`<div class="settings">${n(`viewBob`,`走路晃動`)}${n(`screenShake`,`畫面震動`)}${n(`showRadar`,`小地圖`)}${n(`bloom`,`泛光特效（舊電腦卡頓可關）`)}${n(`cruise`,`手勢定速前進（左手 ☝️ 停一下就自動往前走，手可以放下休息）`)}
      ${t(`turnSpeed`,`Q/E 轉向速度`,.5,2,.1,e=>`×${e}`)}${t(`mouseSensitivity`,`右鍵拖曳靈敏度`,.5,2.5,.1,e=>`×${e}`)}${t(`fov`,`視野（FOV）`,60,90,1,e=>`${e}°`)}
      ${t(`volume`,`手勢音效音量（0＝靜音）`,0,1,.1,e=>`${Math.round(e*100)}%`)}${t(`fxIntensity`,`特效與閃光強度`,.3,1,.1,e=>`${Math.round(e*100)}%`)}${t(`hurtVignette`,`受傷紅色暈影`,0,1,.1,e=>`${Math.round(e*100)}%`)}
      <label class="set"><span>快速轉身（X）</span><select data-set="turnMode">${[[`smooth`,`平滑轉 0.25 秒`],[`fade`,`淡出淡入（最不暈）`],[`instant`,`瞬間`]].map(([t,n])=>`<option value="${t}" ${e.turnMode===t?`selected`:``}>${n}</option>`).join(``)}</select></label></div>`}bindSettings(e){e.querySelectorAll(`[data-set]`).forEach(e=>e.addEventListener(`input`,()=>{let t=e.dataset.set,n=e.type===`checkbox`?e.checked:e.tagName===`SELECT`?e.value:Number(e.value);this.store.update(e=>{e.settings[t]=n});let r=e.parentElement.querySelector(`b`);r&&(r.textContent=t===`fov`?`${n}°`:[`fxIntensity`,`hurtVignette`,`volume`].includes(t)?`${Math.round(n*100)}%`:`×${n}`)}))}showPause({input:e=`keyboard`}={},t,n){let r=this.mount(Sf(`<div class="screen pause ui-block"><div class="card"><h2>暫停</h2>
      ${e===`gesture`?`<div class="sub">雙手離開畫面 2 秒也會自動暫停</div>`:`<div class="sub">X 或 R：快速轉身 180°　Shift：閃避</div>`}
      ${this.settingsHtml()}
      <div class="row"><button class="primary" data-r>繼續（Esc）</button><button data-q>放棄這局回城</button></div></div></div>`));this.bindSettings(r),r.querySelector(`[data-r]`).onclick=t,r.querySelector(`[data-q]`).onclick=n}showResult(e,t,n){let r=this.data,i=e.loot.map(e=>typeof e==`string`?r.equipment.items.get(e)?.name:e?.name).filter(Boolean),a=e.victory&&e.nextStage&&r.stages.get(e.nextStage),o=(t.newUnlocks||[]).map(e=>r.classes.get(e)?.name||r.stages.get(e)?.name||e),s=this.mount(Sf(`<div class="screen result ui-block"><div class="card">
      <h2 class="${e.victory?`win`:`lose`}">${e.victory?`🏆 通關！`:`💀 倒下了…`}</h2>
      ${e.outro?.length?`<div class="outro">${e.outro.map(e=>e&&typeof e==`object`?`<b class="spk">${Q(e.speaker)}</b>：「${Q(e.text)}」`:Q(e)).join(`<br>`)}</div>`:``}
      ${!e.victory&&e.bossTime?(()=>{let n=Math.min(1,e.time/e.bossTime),r=Math.max(0,Math.round(e.bossTime-e.time));return`<div class="prog"><div class="bar"><i style="width:${n*100}%"></i><span class="boss" title="魔王">👑</span></div>
          <div class="sub">${e.foe===`guardian`?`已經打到守關者了！`:r>0?`再撐 <b>${r}</b> 秒魔王就出現了`:`已經打到魔王了！`}${t.best?`　·　這關最佳：${Math.floor(t.best/60)}:${String(Math.floor(t.best%60)).padStart(2,`0`)}`:``}</div></div>`})():``}
      <div class="grid">
        <div><b>${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,`0`)}</b><small>時間</small></div>
        <div><b>${e.kills}</b><small>擊倒</small></div>
        <div><b>Lv ${e.level}</b><small>局內等級</small></div>
        <div><b>+${e.gold}</b><small>金幣</small></div>
        <div><b>+${e.accountXp}</b><small>帳號經驗</small></div>
      </div>
      ${t.firstClearGold?`<div class="gain">⭐ 首次通關獎勵 +${t.firstClearGold} 金幣</div>`:``}
      ${t.levelsGained?`<div class="gain">冒險者等級 +${t.levelsGained}！獲得天賦點</div>`:``}
      ${i.length?`<div class="gain">🎁 裝備：${i.map(Q).join(`、`)}${t.autoEquipped?.length?`（已自動裝上：${t.autoEquipped.map(Q).join(`、`)}）`:``}</div>`:``}
      ${o.length?`<div class="gain">🔓 解鎖：${o.map(Q).join(`、`)}</div>`:``}
      ${e.edLines?.length?`<div class="edres">${e.edLines.map(e=>e&&typeof e==`object`?`<p><b class="spk">${Q(e.speaker)}</b>：「${Q(e.text)}」</p>`:`<p>${Q(/^艾德|：/.test(e)?e:`艾德：「${e}」`)}</p>`).join(``)}</div>`:``}
      ${e.victory?``:`<div class="sub">死亡也保留全部金幣與已開寶箱的裝備</div>`}
      <div class="row">${a?`<button class="primary" data-next>下一關：${Q(a.name)}（N）</button>`:``}<button class="${a?``:`primary`}" data-c>回城（Enter）</button><button data-again>再來一局（R）</button></div>
    </div></div>`));s.querySelector(`[data-c]`).onclick=()=>n(!1),s.querySelector(`[data-again]`).onclick=()=>n(!0),a&&(s.querySelector(`[data-next]`).onclick=()=>n(`next`));let c=e=>{let t=e.key.toLowerCase(),r=t===`enter`?!1:t===`r`?!0:t===`n`&&a?`next`:void 0;r!==void 0&&(removeEventListener(`keydown`,c),n(r))};setTimeout(()=>addEventListener(`keydown`,c),400)}showError(e){this.mount(Sf(`<div class="screen ui-block"><div class="card"><h2>載入失敗</h2><pre>${Q(e)}</pre></div></div>`))}},Tf=`okokok.save`;function Ef(){return{version:2,gold:0,accountXp:0,accountLevel:1,talentPoints:0,talents:{},inventory:[],equipped:{weapon:null,armor:null,accessory1:null,accessory2:null},unlockedClasses:[`mage`],clearedStages:[],unlockedStages:[`p_1`],selectedClass:`mage`,settings:{turnSpeed:1,mouseSensitivity:1,screenShake:!0,viewBob:!0,fov:70,turnMode:`smooth`,fxIntensity:1,hurtVignette:1,moveMode:`proto`,cruise:!1,volume:.8,showRadar:!0,bloom:!0,handedness:`right`,tutorialDone:!1},stats:{runs:0,wins:0,kills:0,bestTime:0,playSeconds:0},best:{},history:[]}}var Df={1:e=>{let t=e.equipped||{},n=(e.unlockedStages||[]).filter(e=>e!==`prologue`);return{...e,unlockedStages:n.length?n:[`p_1`],equipped:{weapon:t.weapon??null,armor:t.armor??null,accessory1:t.trinket1??t.accessory1??null,accessory2:t.trinket2??t.accessory2??null}}}};function Of(e){if(!e||typeof e!=`object`)return Ef();let t=e.version??0;for(;t<2;){let n=Df[t];e=n?n(e):{...e},t++,e.version=t}let n=Ef();return{...n,...e,settings:{...n.settings,...e.settings},stats:{...n.stats,...e.stats},equipped:{...n.equipped,...e.equipped}}}function kf(e=globalThis.localStorage){let t;try{t=Of(JSON.parse(e?.getItem(`okokok.save`)||`null`))}catch(n){console.warn(`[save] 存檔損毀，已備份並重建`,n);try{e.setItem(Tf+`.corrupt`,e.getItem(Tf))}catch{}t=Ef()}let n=new Set;return{get:()=>t,update(e){e(t),this.flush(),n.forEach(e=>e(t))},flush(){try{e?.setItem(Tf,JSON.stringify(t))}catch(e){console.warn(`[save] 寫入失敗`,e)}},reset(){t=Ef(),this.flush(),n.forEach(e=>e(t))},export:()=>JSON.stringify(t),import(e){t=Of(JSON.parse(e)),this.flush(),n.forEach(e=>e(t))},onChange(e){return n.add(e),()=>n.delete(e)}}}var Af=class{constructor(){this.samples=[],this.secFrames=0,this.secT=0,this.fpsHistory=[],this.fps=0}frame(e){this.samples.push(e),this.samples.length>600&&this.samples.shift(),this.secFrames++,this.secT+=e,this.secT>=1e3&&(this.fps=this.secFrames*1e3/this.secT,this.fpsHistory.push(this.fps),this.fpsHistory.length>600&&this.fpsHistory.shift(),this.secFrames=0,this.secT=0)}report(){let e=[...this.samples].sort((e,t)=>e-t),t=this.fpsHistory;return{fps:Math.round(this.fps),avgFps:t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,minFps:t.length?Math.round(Math.min(...t)):0,p95FrameMs:e.length?+e[Math.floor(e.length*.95)].toFixed(1):0,memMB:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null}}reset(){this.samples.length=0,this.fpsHistory.length=0}},jf=new URLSearchParams(location.search),Mf=(e,t)=>jf.has(e)?Number(jf.get(e)):t,Nf=1/60,Pf=600,Ff=Object.assign({"./gesture/index.js":()=>e(()=>import(`./gesture-PGCQm-C9.js`).then(e=>e.r),__vite__mapDeps([0,1,2,3,4]),import.meta.url)}),$={data:null,store:null,view:null,hud:null,screens:null,sim:null,bus:te(),keyboard:null,gesture:null,bot:null,perf:new Af,timeScale:Mf(`speed`,1),acc:0,inputMode:`keyboard`,aim:{x:.5,y:.5},lastMove:{forward:0,strafe:0,turn:0},runConfig:null,choiceOpenedAt:0};window.__game=$;async function If(){let e=document.getElementById(`ui`);try{$.data=await A(`./data/`)}catch(e){throw document.getElementById(`ui`).innerHTML=`<div class="screen"><div class="card"><h2>資料載入失敗</h2><pre>${e.message}</pre></div></div>`,e}$.store=kf(),$.view=new Vd(document.getElementById(`three`)),$.view.noBloom=jf.has(`lowfx`),$.hud=new lf(document.getElementById(`hud`)),$.hud.getInput=()=>$.inputMode,$.screens=new wf(e,{data:$.data,store:$.store,onStart:zf}),addEventListener(`keydown`,()=>$.gesture?.keyboardActivity?.()),$.keyboard=ne({bus:$.bus,getContext:()=>({state:$.sim?.state,classId:$.sim?.classId,skills:$.sim?.classDef.skills,chargeTime:$.sim?.skillStats(`arrow`)?.charge_time,turnSpeed:$.store.get().settings.turnSpeed,mouseSensitivity:$.store.get().settings.mouseSensitivity,turnMode:$.store.get().settings.turnMode})}),Gf(),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.sim?.state===`playing`&&Wf(`hidden`)}),addEventListener(`blur`,()=>{$.sim?.state===`playing`&&!jf.has(`autoplay`)&&!jf.has(`stress`)&&Wf(`blur`)}),jf.has(`debug`)&&(document.getElementById(`debug`).hidden=!1),jf.has(`autostart`)||jf.has(`autoplay`)||jf.has(`stress`)?zf({classId:jf.get(`class`)||`mage`,stageId:jf.get(`stage`)||(jf.has(`stress`)?`sandbox`:`p_1`),input:`keyboard`}):Rf(),requestAnimationFrame(Xf)}var Lf=e=>[...$.data.classes.values()].filter(t=>t.unlock&&t.unlock!==`start`&&(e.clearedStages||[]).includes(t.unlock)).map(e=>e.id);function Rf(){$.hud.root.hidden=!0,$.view.clearScene();let e=$.view.showTownScene($.store.get().clearedStages.length);{let e=$.store.get(),t=[...$.data.classes.values()].filter(t=>!e.unlockedClasses.includes(t.id)).map(e=>e.id);t.length&&$.store.update(e=>{e.unlockedClasses=[...e.unlockedClasses,...t]})}let t=$.store.get(),n=$.data.story,r=[...$.data.stageOrder||[]].reverse().find(e=>t.clearedStages.includes(e)),i=Xd(n,{lastCleared:r,newClass:$.pendingClassUnlock,seenTown:t.storySeenTown||[],classId:$.runConfig?.classId||t.selectedClass,joined:Lf(t),greet:$.pendingPartyGreet});$.pendingClassUnlock=null,$.pendingPartyGreet=null,$.store.update(e=>{e.storySeenTown=[...new Set([...e.storySeenTown||[],i.markSeen])]}),$.screens.showTown({townLinesFor:e=>{let t=$.store.get(),i=Xd(n,{lastCleared:r,seenTown:t.storySeenTown||[],classId:e,joined:Lf(t)});return $.store.update(e=>{e.storySeenTown=[...new Set([...e.storySeenTown||[],i.markSeen])]}),i.lines},townLines:i.lines,campItems:e?.unlocked||[],gestureAvailable:Object.keys(Ff).length>0,devUnlock:jf.has(`unlockall`),dev:jf.has(`dev`)||jf.has(`unlockall`)})}async function zf({classId:e,stageId:t,input:n}){let{data:r,store:i}=$;$.runConfig={classId:e,stageId:t,input:n},$.bossFocus=null,$.slowmo=0,$.camWait=!1,clearTimeout($.camT),$.screens.clear();let a=i.get(),o=new je({data:r,classId:e,stageId:t,metaMods:uf(a,r,e),seed:jf.has(`seed`)?Mf(`seed`):void 0});$.sim=o,$.acc=0,await $.view.attach(o,r),$.hud.root.hidden=!1,$.hud.setup(o,a.settings),$.hud.prayCharge=null,$.hud.ultCharge=0,$.hud.setSelected($.keyboard.selected()),$.bot=jf.has(`autoplay`)||jf.has(`stress`)?Ne(o):null,$.perf.reset(),o.bus.on(`choice:open`,e=>{$.choiceOpenedAt=performance.now(),$.hud.setChoosing(!0),$.gesture?.setMenu?.(!0),$.hud.prayCharge=null,$.screens.showLevelUp(e,e=>$.bus.emit({type:`choose`,index:e,source:`mouse`,at:performance.now()}),o.cards.summary(),o.pendingLevels,{lockMs:e.rerolled?250:Pf,input:$.inputMode,data:r,classId:o.classId,rerolls:o.rerolls,onReroll:()=>$.bus.emit({type:`reroll`,source:`mouse`,at:performance.now()})})}),o.bus.on(`choice:made`,()=>{o.state===`playing`&&($.screens.clear(),$.hud.setChoosing(!1),$.gesture?.setMenu?.(!1))}),o.bus.on(`run:end`,e=>setTimeout(()=>Bf(e),e.victory?1600:1100));let s=()=>{let e=o.skillStats(`holy`)?.seal_hold_time;e&&$.gesture?.tune?.({holdTime:e})};o.bus.on(`player:stats`,s),s();let c=a.taught||[],l=a.settings?.moveMode||`proto`,u=(a.storySeenIntro||[]).includes(t);a.clearedStages.includes(t),$.hud.partyJoined=Lf(a);let d=t=>Wd(r.story,{classId:e,input:t,taught:c,moveMode:l});$.hud.onStoryDone=e=>i.update(t=>{t.taught=[...new Set([...t.taught||[],e])]});let f=r.story?.chapters?.[String(o.stage.chapter??``)],p=f&&[...r.stages.values()].find(e=>e.chapter===o.stage.chapter)?.id===t;$.hud.splash(p?`${f.title}・${f.subtitle}`:o.stage.name||t,`#ffd36b`),p&&!u&&(o.stage.name||t)!==f.subtitle&&setTimeout(()=>$.sim===o&&$.hud.tq?.push({text:`📍 ${o.stage.name||t}`,sec:2.5,life:40}),1800);let m=Kd(r.story,t,{input:n,classId:e,seen:u}),h=d(n).length?m.slice(0,2).map(e=>({...e,hold:2})):m;h[0]&&={...h[0],onStart:()=>i.update(e=>{e.storySeenIntro=[...new Set([...e.storySeenIntro||[],t])]})},$.hud.storyLines(h,2.4,1.7);let g=()=>{if($.sim!==o)return;let n=$.inputMode,i=d(n);$.hud.appendStory(qd(i)),i.length||$.hud.appendStory(Kd(r.story,t,{input:n,classId:e,seen:u}).slice(h.length)),$.hud.setTriggers(Gd(r.story,{classId:e,input:n,taught:c}))};o.bus.on(`boss:defeated`,e=>{$.slowmo=1.2,$.bossFocus={x:e.x,z:e.z,t:0}}),n===`gesture`?(await Kf(e),g()):(qf(),g())}function Bf(e){if($.sim?.result!==e)return;let t={levelsGained:0,newUnlocks:[]},n=e.victory&&!$.store.get().clearedStages.includes(e.stage),r=$.sim?.enemies?.active?.find?.(e=>e.boss&&!e.def?.guardian&&e.hp>0),i=!r&&$.sim?.enemies?.active?.find?.(e=>e.def?.guardian&&!e.dying&&e.hp>0);jf.has(`stress`)||$.store.update(n=>{t=hf(n,e,$.data)}),$.pendingClassUnlock=t.newUnlocks?.find(e=>$.data.classes.has(e))||null,n&&($.pendingPartyGreet=[...$.data.classes.values()].find(t=>t.unlock===e.stage)?.id||$.pendingPartyGreet);let a=$.runConfig||{},o=$.data.story,s=$.data.stages.get(e.stage);window.__lastResult={...e,perf:$.perf.report()},$.hud.setChoosing(!1),$.hud.prayCharge=null;let c=e.victory?``:tf(o,{classId:a.classId,chapter:s?.chapter??0,vars:r?{bossHp:Math.max(1,Math.round(r.hp/r.maxHp*100))}:i?{guardianHp:Math.max(1,Math.round(i.hp/i.maxHp*100))}:{},last:$.lastDefeat});c&&($.lastDefeat=c);let l=e.victory?[...(n?[...$.data.classes.values()].filter(t=>t.unlock===e.stage).map(e=>e.id===a.classId?o?.classes?.[e.id]?.self_clear:o?.classes?.[e.id]?.unlock):[]).filter(Boolean),Hd(o?.town?.[e.stage],`keyboard`,a.classId)].filter(Boolean):[],u=e.victory?Yd(o,{stageId:e.stage,firstClear:n,classId:a.classId}):[];l.length&&!u.length&&($.store.update(t=>{t.storySeenTown=[...new Set([...t.storySeenTown||[],e.stage])]}),$.pendingClassUnlock=null);let d={...a,input:$.inputMode||a.input},f=()=>($.hud.root.querySelector(`.chestbanner`)?.classList.remove(`go`),$.hud.el?.toast?.classList.remove(`show`),$.screens.showResult({...e,edLines:u.length?[]:l,outro:u.length?[]:e.victory?Jd(o,e.stage,a):c.split(`
`).filter(Boolean),foe:r?`boss`:i?`guardian`:null},t,t=>{t===`next`&&e.nextStage?zf({...$.runConfig,stageId:e.nextStage}):t?zf($.runConfig):($.sim=null,$.view.detach(),Rf())}));u.length?$.screens.showEnding([...Jd(o,e.stage,d),...u],f):f()}function Vf(e,t,n=$.view){let r=e.player,i=innerWidth,a=innerHeight,o=Hf(n),s=[t[0]];for(let e=1;e<t.length;e++){let n=t[e-1],r=t[e],i=Math.max(1,Math.ceil(Math.hypot(r.x-n.x,r.y-n.y)/.01));for(let e=1;e<=i;e++)s.push({x:n.x+(r.x-n.x)*e/i,y:n.y+(r.y-n.y)*e/i})}let c=[];for(let t of e.enemies.active){if(t.dying)continue;let e=Math.hypot(t.x-r.x,t.z-r.z);if(e<2||e>16)continue;let o=t.def.size||1.2,s=n.worldToScreen(t.x,t.y||0,t.z),l=n.worldToScreen(t.x,(t.y||0)+o*1.3,t.z);if(!s.front)continue;let u=Math.max(14,Math.abs(s.y-l.y)*.4);c.push({x:s.x/i,top:l.y/a,bot:s.y/a,half:u/i,d:e})}let l=s.map(e=>{let t=null;for(let n of c)Math.abs(e.x-n.x)<n.half&&e.y>=n.top&&e.y<=n.bot+.025&&(!t||n.d<t.d)&&(t=n);let i=n.screenToWorld(e.x,e.y,{snapPx:0})||{x:r.x,z:r.z-14},a=i.x-r.x,s=i.z-r.z,l=Math.hypot(a,s);return l<.001&&(a=-Math.sin(r.yaw),s=-Math.cos(r.yaw),l=1),{ux:a/l,uz:s/l,hit:t?t.d:null,ground:Math.max(4,Math.min(14,e.y<o?14:l))}}),u=l.map((e,t)=>e.hit==null?-1:t).filter(e=>e>=0);u.length&&P(l,r.yaw)*8<1&&(u=[],l.forEach(e=>{e.hit!=null&&(e.ground=Math.max(4,Math.min(14,e.hit)))}));let d=l.map((e,t)=>{if(!u.length)return e.ground;if(e.hit!=null)return e.hit;let n=-1,r=-1;for(let e of u)if(e<t)n=e;else{r=e;break}return n<0?l[r].hit:r<0?l[n].hit:l[n].hit+(l[r].hit-l[n].hit)*(t-n)/(r-n)}).map(e=>Math.max(4,Math.min(14,e)));return l.map((e,t)=>{let n=d[Math.max(0,t-1)],i=d[t],a=d[Math.min(d.length-1,t+1)],o=u.length?i:Math.max(Math.min(n,i),Math.min(Math.max(n,i),a));return{x:r.x+e.ux*o,z:r.z+e.uz*o}})}function Hf(e){let t=e.camera;return t?e.worldToScreen(t.position.x-Math.sin($.sim.player.yaw)*1e4,0,t.position.z-Math.cos($.sim.player.yaw)*1e4).y/innerHeight:0}function Uf(e,t){return Te(Vf(e,t),e.skills.get(`rift`)?.stats?.max_length||14,e.player).map(e=>{let t=$.view.worldToScreen(e.x,.05,e.z);return{x:t.x/innerWidth,y:t.y/innerHeight}})}function Wf(e){let t=$.sim;t&&t.state===`playing`&&(t.pause(e),$.gesture?.setMenu?.(!0),$.hud&&($.hud.prayCharge=null),$.screens.showPause({input:$.inputMode},()=>$.bus.emit({type:`resume`,source:`mouse`}),()=>{t.end(!1)}))}function Gf(){let e=$.bus;e.on(`cast`,e=>{let t=$.sim;if(!t)return;let n=$.view;if(e.repeat&&$.sim.canCast(e.skill,e.source)!==!0)return;e.skill===`meteor`&&e.source===`gesture`&&t.canCast(`meteor`)===`energy`&&t.skills.get(`fire`)&&($.hud.tq?.push({text:`☄️ 能量還沒滿，先放火球！`,sec:2,priority:2,dedupe:`meteor_energy`,dedupeWindow:20}),e={...e,skill:`fire`});let r=e.target?e.target:e.aim?n.screenToWorld(e.aim.x,e.aim.y):null,i=e.path?e.skill===`rift`?Vf(t,e.path):e.path.map(e=>n.screenToWorld(e.x,e.y,{snapPx:0})):null;t.cast(e.skill,{target:r&&{x:r.x,z:r.z},enemyId:e.enemyId??r?.enemyId,power:e.power,path:i,source:e.source}),e.skill===`rift`&&($.hud.riftPreview=null,$.riftPts=null),e.skill===`arrow`&&($.hud.chargePower=0)}),e.on(`charged`,e=>{e.skill===`rift`&&$.sim&&e.path?.length>1&&($.riftPts=e.path,$.hud.riftPreview=Uf($.sim,e.path))}),e.on(`fail`,e=>{e.skill===`rift`&&e.reason===`timeout`&&($.hud.riftPreview=null,$.riftPts=null)}),e.on(`reset`,e=>{e.skill===`sword`&&($.hud.riftPreview=null,$.riftPts=null)}),e.on(`ultnotready`,()=>{let e=$.sim?.player;if(!e)return;let t=$.sim.energyMax();$.hud.tq?.push({text:`✊ 能量 ${Math.floor(e.energy)}/${t}，還差 ${Math.max(0,Math.ceil(t-e.energy))}`,sec:2.5,priority:2,dedupe:`ult_energy`,dedupeWindow:4})}),e.on(`aim`,e=>{$.aim={x:e.x,y:e.y},$.hud.aim=$.aim});for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,a,{passive:!0});e.on(`charge`,e=>{if(e.skill===`rift`)$.riftPts=e.path&&e.path.length>1?e.path:null,$.hud.riftPreview=$.riftPts&&$.sim?Uf($.sim,$.riftPts):null;else if(e.skill===`arrow`)$.hud.chargePower=e.power??0;else if(e.skill===`ult`){let t=$.hud.ultCharge||0,n=e.power??0;$.hud.ultCharge=n,$.sim?.state===`playing`&&e.ready!==!1&&(t<.3&&n>=.3?l.pushStart?.():t<1&&n>=1&&l.ready?.())}else if(e.skill===`holy`||e.skill===`lance`){let t=$.hud.prayCharge||($.hud.prayCharge={holy:0,lance:0,waiting:!1,flash:0});t.holy,t.lance,e.skill===`holy`?t.holy=e.power??0:(t.lance=e.power??0,t.waiting=!!e.waiting,e.fired&&(t.flash=1));let n=$.sim?.state===`playing`;e.skill===`holy`&&e.cast&&n&&l.ready(),e.skill===`lance`&&(e.fired?(t.committed=!1,n&&l.fire()):e.cancelled?(t.committed&&n&&l.cancel(),t.committed=!1):(e.committed||e.waiting&&!t.committed)&&(t.committed=!0,n&&l.pushStart()))}else e.skill===`choose`&&$.sim?.state===`levelup`&&$.screens.setChooseProgress(e.index,e.power??0)}),e.on(`select`,e=>$.hud.setSelected(e.skill)),e.on(`choose`,e=>{if($.sim?.state!==`levelup`||(e.at??performance.now())-$.choiceOpenedAt<Pf)return;let t=$.sim.choice?.options?.[e.index-1];$.sim.choose(e.index),t&&$.hud.picked(t.card,t.level)}),e.on(`reroll`,e=>{$.sim?.state!==`levelup`||(e.at??performance.now())-$.choiceOpenedAt<Pf||$.sim.reroll()}),e.on(`look`,e=>{$.sim?.look(e.dyaw||0),e.fade&&$.hud.blink?.()}),e.on(`pause`,e=>Wf(e.reason||e.source)),e.on(`resume`,()=>{$.sim?.state===`paused`&&($.sim.resume(),$.screens.clear(),$.gesture?.setMenu?.(!1))}),e.on(`hint`,e=>{$.inputMode===`gesture`&&e.text&&e.level===`rest`&&$.hud.toast(e.text,4)}),e.on(`dodge`,()=>$.sim?.dodge($.lastMove))}async function Kf(t){let n=Ff[`./gesture/index.js`];if(!n){$.hud.notice(`手勢模組還沒整合，先用鍵盤滑鼠玩`);return}clearTimeout($.camT),$.camWait=!0;let r=$.camT=setTimeout(()=>{$.camT===r&&($.camWait=!1,$.hud.notice(`攝影機還在準備，先用鍵盤也可以`))},15e3);$.hud.tq?.push({text:`📷 正在開啟攝影機，請按「允許」…`,sec:4.5,priority:3,keep:!0,tag:`cam`});let i=()=>{$.camT===r&&(clearTimeout(r),$.camT=null,$.camWait=!1,$.hud.dropToast(`cam`))};try{let r=await n(),a=document.getElementById(`video`);if($.gesture=$.gesture||r.createGestureInput({onCommand:e=>$.bus.emit(e),screen:()=>({w:innerWidth,h:innerHeight})}),$.gesture.setClass?.(t),$.gesture.setMoveMode?.($.store.get().settings.moveMode),await $.gesture.start(a),!$.gestureUi){let[{createHandPreview:t},{mountGestureHint:n}]=await Promise.all([e(()=>import(`./hand-preview-_IEaMXBs.js`).then(e=>e.r),__vite__mapDeps([5,1,3]),import.meta.url),e(()=>import(`./gesture-hint-BEF2XFuj.js`).then(e=>e.t),__vite__mapDeps([6,1,5,3,2]),import.meta.url)]),r=document.createElement(`div`);r.id=`gesture-hint`,document.body.appendChild(r),$.gestureUi={preview:t(document.getElementById(`pipc`),{video:a}),hint:n(r),host:r}}if($.gestureUi.host.hidden=!1,document.getElementById(`pip`).hidden=!1,$.inputMode=`gesture`,t===`priest`&&!($.store.get().taught||[]).includes(`priest:pray_img`)){let e=document.createElement(`img`);e.className=`pray-tip`,e.src=`assets/tutorial/pray.webp`,e.alt=`雙手合十、指尖朝上`,e.onerror=()=>e.remove(),$.gestureUi.host.appendChild(e);let t=$.sim?.bus.on(`skill:cast`,n=>{n.skill===`holy`&&n.source===`gesture`&&(e.remove(),t?.(),$.store.update(e=>{e.taught=[...new Set([...e.taught||[],`priest:pray_img`])]}))})}i()}catch(e){console.warn(`[gesture] 啟動失敗，改用鍵盤`,e),i(),$.hud.notice(`攝影機無法啟動，已切換成鍵盤滑鼠`),$.inputMode=`keyboard`}}function qf(){$.gesture?.stop?.(),document.getElementById(`pip`).hidden=!0,$.gestureUi&&($.gestureUi.host.hidden=!0),$.inputMode=`keyboard`}var Jf=performance.now(),Yf=0;function Xf(e){requestAnimationFrame(Xf);let t=Math.min(100,e-Jf);Jf=e;let n=t/1e3;if($.perf.frame(t),$.keyboard.update(n),$.inputMode===`gesture`&&$.gesture){let t=$.store.get().settings.volume??.8;$._vol!==t&&($._vol=t,l.setVolume(t));let n=!!$.store.get().settings.cruise;$.gesture.setCruise&&$._cruise!==n&&($._cruise=n,$.gesture.setCruise(n)),$.sim?.skills?.has(`holy`)&&$.gesture.tune?.({cdLeft:$.sim.skills.get(`holy`).cd,lanceCd:$.sim.skills.get(`lance`)?.cd??0});{let e=$.sim&&[...$.sim.skills.values()].find(e=>e.def?.ultimate);e&&$.gesture.tune?.({ultReady:$.sim.canCast(e.id)===!0||$.sim.canCast(e.id)===`lock`})}$.gesture.update(e);let r=$.gesture.state;r&&$.gestureUi&&($.gestureUi.preview.draw(r),$.gestureUi.hint.update(r))}let r=$.sim;if(r||$.view.renderIdle(n),r&&$.view.ready&&$.hud.sim===r){$.slowmo>0&&($.slowmo-=n);let e=$.bossFocus,t=$.sim?.player;if(e&&t&&e.t<.6&&($.store.get().settings.turnMode||`smooth`)!==`smooth`)t.yaw=Math.atan2(-(e.x-t.x),-(e.z-t.z)),$.bossFocus=null,$.store.get().settings.turnMode===`fade`&&$.hud.blink();else if(e&&t&&e.t<.6){e.t+=n;let r=Math.atan2(-(e.x-t.x),-(e.z-t.z))-t.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),t.yaw+=r*Math.min(1,n/Math.max(.05,.45-e.t+n)),e.t>=.6&&($.bossFocus=null)}let i=$.view.hitStop>0;i&&($.view.hitStop-=n),$.acc+=$.camWait?0:n*$.timeScale*($.slowmo>0?.3:1)*(i?.08:1);let a=Math.ceil($.timeScale)*2+3,o=0;for(;$.acc>=Nf&&o<a;){$.acc-=Nf,o++;let e=$.bus.move();if($.bot){let{move:t,cmds:n}=$.bot.think(Nf);e=t;for(let e of n)$.bus.emit(e)}$.lastMove=e,jf.has(`stress`)&&Zf(r),r.update(Nf,e)}o>=a&&($.acc=0);let s=$.lastMove,c=r.state===`playing`?Math.min(1,Math.hypot(s.forward,s.strafe)):0;$.view.render(n,c,$.store.get().settings),$.riftPts&&r.state===`playing`&&($.hud.riftPreview=Uf(r,$.riftPts)),$.hud.update(n,$.view,$.aim,o*Nf)}if(jf.has(`debug`)&&(Yf+=n)>.25){Yf=0;let e=$.perf.report(),t=$.view?.info()||{};document.getElementById(`debug`).textContent=`FPS ${e.fps}（平均 ${e.avgFps}／最低 ${e.minFps}）p95 ${e.p95FrameMs}ms\n怪物 ${r?.enemies.count??0}　投射物 ${r?.projectiles.count??0}　寶石 ${r?.gems.count??0}　粒子 ${t.particles??0}\ndraw calls ${t.calls??0}　三角形 ${t.triangles??0}${e.memMB?`　記憶體 ${e.memMB}MB`:``}`}}function Zf(e){let t=Mf(`stress`,150);for(e.player.invuln=99,e.player.hp=e.player.maxHp;e.enemies.count<Math.min(t,e.maxEnemies)&&e.spawnEnemy(e.rng.pick([`slime`,`bat`,`goblin_archer`,`boar`]),{pattern:`ring`}););}If();