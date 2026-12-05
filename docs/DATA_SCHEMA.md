# 《👌👌👌》資料表格式說明（schemaVersion 1）

設計與平衡部負責內容，程式架構部負責載入。repo 位置：`public/data/*.json`。
所有檔案由 `tools/gen.py` 產生；**改數值請改 gen.py 再重跑**，或直接改 JSON（下次重跑會被覆蓋，記得同步）。

## 共通約定

| 項目 | 約定 |
|---|---|
| 單位 | 距離＝公尺（Three.js 世界單位）、時間＝秒、傷害＝整數 HP、速度＝公尺/秒 |
| 百分比 | 一律小數：`0.1` ＝ +10%，`-0.06` ＝ −6% |
| id | 英文 snake_case。主動招 id 固定 8 個：`fire` `lightning` `wind` `ice` `meteor` `rift` `booger` `arrow`；職業 id：`mage` `sword` `rogue` `archer` |
| 文字 | `name`、`desc` 為繁體中文顯示文字 |
| 頂層 | 每檔都有 `"schemaVersion": 1` |

## 修正器（Modifier）— 卡片、天賦、裝備、進化共用

```json
{"stat": "damage", "op": "mul", "value": 0.3, "target": "fire"}
```

- `stat`：要改的數值名稱（見下方「數值名稱表」）。
- `op`：`add`（加法）、`mul`（乘法，同一 stat 的所有 mul **先相加**再乘）、`set`（直接覆蓋，用於旗標或分段數值）。
- `target`：可省略。省略＝全域（套用到所有招式／角色屬性）；填招式 id 或自動技能卡 id＝只套用到那個。
- **計算順序**：`最終值 = set ?? ((基礎值 + Σadd) × (1 + Σmul))`。同一 stat 有多個 set 時，取最後套用的（卡片等級由低到高、進化最後）。
- 冷卻下限 0.15 秒；`cooldown` 的 Σmul 下限 −0.6（避免冷卻歸零）。
- 卡片 `levels[i]` 是**升到第 i+1 級時新增**的修正器，持有 3 級＝套用 levels[0]+levels[1]+levels[2]。

## 檔案一覽

### config.json — 全域常數
程式部會讀的鍵：`run_duration`(240)、`max_enemies`(150)、`pickup_radius`(2.5)、`spawn_front_ratio`(0.7)。其他：

| 鍵 | 說明 |
|---|---|
| `boss_time` | 魔王出場秒數（210 ＝ 3:30） |
| `soft_time_limit` | 330 秒魔王仍在 → 魔王狂暴（傷害 x2、移速 x1.5） |
| `spawn_front_arc_deg` / `spawn_distance` | 前方扇形角度、生成距離範圍 |
| `gesture_damage_bonus` | 用手勢施放主動招時傷害 +25% |
| `keyboard_cast_lock` | 鍵盤滑鼠施放法師招式的最短間隔 0.6 秒（手勢結印約 0.9 秒，避免鍵盤遠強於手勢） |
| `global_cast_lock` | 兩次主動招最短間隔 |
| `chest_qualities` / `boss_chest` | 寶箱品質與升級次數；魔王死亡掉 boss 品質大寶箱（保證進化＋金幣＋裝備） |
| `early_game` | 新手保護：`pickup_radius_mul`、`enemy_damage_mul`，[[秒, 倍率]] 線性內插 |
| `pre_boss_heal` | 魔王出場時回復最大生命的比例 |
| `gem_merge_over` / `gem_magnet_level_up` | 寶石合併門檻；升級時吸回全場寶石 |
| `heal_drop_*` / `gold_drop_chance` | 擊殺掉雞腿、金幣 |
| `chest_choices` | 寶箱一次給 1/3/5 個升級的機率 |
| `max_active_slots` / `max_passive_slots` / `card_max_level` / `choices_per_level` / `reroll_per_run` | 選卡規則 |
| `full_build_fallback` | 卡全滿時給的替代選項 |
| `no_downtime_rules` | 防冷場：30 秒沒獎勵就保底掉大寶石；`min_enemies_curve` [[秒, 最少在場數],…] 線性內插（取代固定 min_enemies_on_field）；`levelup_min_interval` 兩次選卡畫面最少間隔（v3.5 起 8 秒），多的經驗排隊不連跳；`max_seconds_without_levelup` 40 秒沒升級就讓下一隻擊殺掉 level_orb；`topup_per_second` 保底補怪限速 |

### classes.json
`classes[]`：`id`、`name`、`unlock`（`start` 或通關的副本 id）、`difficulty`(1–3)、`stats`（`max_hp` `move_speed` `armor` `crit` `regen`）、`skills[]`。
`skills[]`：`id`（8 個主動招之一）、`name`、`seals`（法師結印序列，對應手勢部的印名）、`key`、`ultimate`、`stats`（該招所有基礎數值）、`role`。

- `armor`：每次受擊扣減的固定傷害（最低仍受 1 點）。
- `boss_damage`：只對 boss:true 的敵人生效的傷害加成（mul），用來補單體弱的職業，不影響清怪。
- 卡片解讀（程式部定、設計部同意）：`full_charge_hold`＝蓄到 85% 視為拉滿；`overheal_to_damage`＝滿血時每次吸血改為造成 6 倍吸血量的傷害；地雷＝只有沒打中的鼻屎變地雷，超過 mine_max 時最舊的先消失。
- 弓箭手 `arrow`：`damage`＝最低蓄力傷害、`damage_full`＝拉滿傷害、中間線性；拉滿時 `pierce` 改用 `pierce_full`。
- 隕石 `meteor`：`energy_cost` 能量，每擊殺 1 隻 +1；`boss_damage_mul` 0.5＝對魔王只造成一半傷害（隕石是清怪大招，不該秒魔王）。
- 弓箭手 `full_charge_aim_assist_deg`：拉滿的金箭若魔王在準心這個角度內，自動修正朝魔王飛。

### cards.json
- `rules`：抽卡規則（文字＋數值），`owned_weight_mult` 等。
- `cards[]`：`id`、`kind`（`skill` 招式強化／`auto` 自動技能／`stat` 屬性）、`class`（僅 skill 卡有）、`target`、`name`、`desc`、`weight`（抽中權重）、`levels[5][]`（修正器）、`stats`（僅 auto 卡：1 級基礎數值）。
- 欄位：`skill`+`auto` 共用 6 格（active），`stat` 6 格（passive）。
- `evolutions[]`：`id`、`name`、`class`、`requires`（`"卡id@等級"` 陣列，全部滿足才可進化）、`replaces`（進化後取代哪張卡的欄位）、`desc`、`mods`（進化追加的修正器，疊在原卡 5 級之上）。

### enemies.json
- `theme_map`：主題 → 原型(archetype) → 怪物 id，關卡部配怪用。
- `enemies[]` 共通：`id` `name` `theme` `archetype` `hp` `contact_damage` `speed` `radius` `xp` `behavior` `sprite`。
  - `radius`＝外觀大小（看板尺寸依據）；**碰撞半徑＝radius × 0.6**（程式部約定）。
  - `behavior`：`chase` 直衝、`keep_distance` 保持距離射擊、`charge` 蓄力衝撞、`suicide` 自爆、`flee` 逃跑（寶藏小鬼，`despawn_after` 秒後消失）、`wander` 原地慢慢亂走（迷路的寶藏小鬼，不消失）。
  - `attack`：遠程／衝撞／自爆參數（`telegraph`/`windup`＝出手前預警秒數，一定要有視覺或音效提示）。
  - `on_death.spawn/count`：死亡分裂。
  - `fly`、`knockback_resist`(0–1)、`freeze_resist`(0–1，魔王 0.75＝凍結時間 x0.25)。
- 精英：`elite: true`、`drops.chest`、`scale`。
- 魔王／守關者：`boss: true`（守關者另有 `guardian: true`）、`phase_overrides[]`（與 phases 對齊：`min_enemies` 該階段最少在場數、`summon {enemy,count,interval}` 定時召喚）、`enrage_after`（出場幾秒後狂暴）、`hp_scaling`（出場時依玩家進化次數與等級縮放血量，公式見欄位內 formula）、`fatigue`（戰鬥超過 start 秒後，受到的傷害每秒加 damage_taken_per_sec，最多 max_bonus，並顯示 show_ui 提示）、`phase_rewards[]`（血量降到 `at_hp` 時掉 `reward`；`level_orb`＝撿到剛好升一級的經驗球；`chest`＋`quality`＝掉寶箱）、`phases[]`（`until_hp` 血量比例以上使用的 `skills`）、`skills{}`（每招參數）。
- 實際血量 ＝ `hp × 副本 hpMul × 事件 hpMul`；實際傷害 ＝ `damage × 副本 damageMul`。

### waves.json
`stages{stageId}`：`chapter` `name` `theme` `hpMul` `damageMul` `densityMul` `mechanic`（地形機制）`boss` `duration_target` `rewards` `boss_time`（本副本魔王出場秒數：一般 180、章節魔王副本 120，優先於 config）`profile`（本章波形名稱，顯示用）`min_enemies_curve`（本副本的保底曲線，優先於 config）`events[]`。

寶箱品質：`drops.quality` 或 chest 事件的 `quality`＝`bronze`/`silver`/`gold`/`boss`，對應 config.chest_qualities 的升級次數。專屬事件帶 `signature: true`，fallback 可帶 `drops_last`（最後一隻掉的寶箱）。

`events[]` 型別：

| type | 欄位 | 說明 |
|---|---|---|
| （省略）＝spawn | `t:[開始,結束]` `enemy` `rate`（隻/秒）`rate_end`（可省略，線性漸增）`hpMul` `pattern` `wave` | 持續生怪 |
| spawn 共通選填 | `xpMul`、`max_alive` | xpMul 乘在該事件怪物的經驗值上（預設 1）；max_alive＝這種怪在場上限，到上限就暫停生成（保底補怪也不補這種） |
| spawn（突襲） | 同上加 `surge: true` | 10–15 秒高壓窗口，UI 可顯示「怪潮來襲」 |
| spawn（一次） | `t:[秒,秒]` `enemy` `count` `hpMul` `pattern` | 一次湧出 |
| `elite` | `t`（單一秒數）`enemy` `hpMul` `drops` | 精英出場 |
| `boss` | `t` `enemy` `hpMul` | 魔王/守關者出場 |
| `event` | `t` `kind` `duration` 或 `params`、`name`、`desc`、`fallback` | 地圖事件。kind：通用 `altar`/`merchant`，以及每主題 3 個章節專屬事件（見 waves 內 name/desc/params）。**程式還沒實作的 kind，請改用 `fallback`（enemy/count/hpMul/pattern）在 t 時一次生出**，確保不冷場 |
| `chest` | `t` `reason` `evolution_priority` | 直接掉寶箱（3:28 魔王前） |
| `clear_field` | `t` `keep` | 只保留最近 keep 隻怪，其餘淡出（魔王登場清場） |

`pattern`：`front_arc`（前方扇形，依 spawn_front_ratio）、`ring`（四周環狀）、`burst`（前方一團）。
`endless`：無盡模式的成長參數。

### progression.json
- `run_level.xp_to_next[L-1]`：從 L 級升到 L+1 需要的經驗。`gem_values`：寶石大小對應經驗。
- `account_level`：帳號等級曲線，每級 1 天賦點，上限 50。
- `run_rewards`：結算公式（文字）、死亡保留規則。
- `chest_equipment_drop`：各來源寶箱掉裝備機率（另外照常給卡片升級）。

### talents.json
`branches[].nodes[]`：`id` `name` `max` `cost`（每級點數）`per_level`（每級修正器）`capstone`（頂點，需該分支已投 15 點）`desc`。

### equipment.json
- `slots`、`rarities`（`base_mult` 主屬性倍率、`affixes` 隨機詞綴數、`legendary_affix`、`drop_weight`、`salvage` 分解素材數）。
- `bases[]`：`slot` `class`（武器才有）`main`（主屬性修正器，value 為 1 級普通值）`min_chapter`。
- `affixes[]`：`mod.value` 為 null，掉落時在 `range` 內隨機。
- `legendary_affixes[]`：改變玩法的特殊效果。
- `enhance`：強化等級、每級加成、素材與金幣花費。`shop`：商店規則與價格。

## 數值名稱表（stat）

**角色**：`boss_damage`（對魔王與守關者的額外傷害，0.6＝+60%，職業基礎屬性）`max_hp` `move_speed` `armor` `regen`(每秒) `crit` `crit_damage`(暴擊額外倍率，基礎 0.5) `pickup_radius` `xp_gain` `gold_gain` `revives` `choices_per_level` `reroll` `low_hp_damage` `heal_on_kill` `cheat_death` `gem_burst`

**招式通用**：`damage` `cooldown` `radius` `range` `speed` `width` `length` `pierce` `projectiles`(一次發射數) `duration`

**招式專屬**（`set` 為主）：
- fire：`split_count` `split_damage` `burn_dps` `burn_time` `fire_trail`
- lightning：`chain` `chain_falloff` `always_crit` `auto_cast_interval`
- wind：`wind_reflect_ice`
- ice：`freeze` `frozen_damage_taken` `shatter_damage`
- meteor：`energy_cost` `meteor_count` `delay`
- 法師全域：`seal_hold_time`（結印需維持的時間倍率）`free_cast_chance`
- rift：`max_length` `linger_time` `linger_dps` `linger_slow` `echo_count` `echo_damage` `wave_damage` `wave_count` `lifesteal_per_hit` `parry_window` `counter_damage` `pull` `collapse_damage` `overheal_to_damage` `mirror_slash`
- booger：`mine_time` `mine_max` `split_count` `split_damage` `poison_dps` `poison_stacks` `poison_spread` `bounce` `big_every` `big_mult` `always_mine` `mine_chain` `poison_pool` `pool_radius` `pool_time` `homing`
- arrow：`charge_time` `damage_full` `full_charge_hold` `scatter_count` `scatter_damage` `scatter_on_partial` `scatter_recursive` `full_charge_crit` `mark_amp` `mark_spread` `rain_dps` `rain_radius` `rain_time` `all_full_charge` `fan_deg` `return`
- 自動技能：見各卡 `stats` 鍵（`count` `orbit_radius` `rot_speed` `hit_interval` `tick` `strikes` `slow` `slow_time` `charges` `burst_damage` `burst_radius` `knockback`）

程式遇到不認得的 stat 請忽略並在 console 警告一次，不要當掉。

## v3.7 新增欄位（回血系統、牧師）

- config：`heal_drop_chance` 0.025、`heal_drop_amount` 20、`heal_drops` {`elite_heal` 精英／寶藏小鬼必掉的大雞腿回血量、`tank_heal_chance` 坦克型掉雞腿機率、`low_hp_pity` {`hp_below`,`seconds`} 低血保底：血量低於比例且這麼多秒沒撿到回血，下一隻擊殺必掉雞腿、`heal_pickup_despawn` 雞腿存在秒數}、`levelup_heal_pct` 升級回復最大生命比例、`kill_heal_cap_per_sec` 擊殺回血每秒上限。
- 新角色屬性：`kill_heal`（add，每擊殺回血；lg_vampire 也改用這個）、`heal_power`（mul，所有回血量倍率，牧師專屬裝備會加；計算：回血 ×(1+Σheal_power mul)）。
- 新屬性卡：`stat_leech` 吸血（kill_heal +0.4/級）、`stat_regen` 再生（regen +0.4/級）。
- 牧師 `priest`：招式 `holy`（聖光環），手勢 `pray`＝雙手合十（兩掌相貼、指尖朝上，雙手手腕距離 < 手掌寬，持續 seal_hold_time 秒觸發）。鍵盤 LMB。
  - holy stats：damage、cooldown、radius（以玩家為中心）、knockback、heal_base、heal_per_hit、heal_cap（每次施放回血 = heal_base + min(heal_cap, 命中數×heal_per_hit)，再乘 heal_power）、seal_hold_time。
  - 卡片修正欄位：smite_damage／smite_count（光矛，自動瞄準 20 公尺內血量最高的怪）、zone_dps／zone_heal_ps／zone_time（聖域：留在施放位置的圓，半徑＝holy radius×0.6）、overheal_shield_cap（溢出回血轉護盾，上限＝最大生命比例）、shield_burst（護盾破掉時對周圍造成傷害）。
  - 進化欄位：smite_aoe_radius、smite_kill_heal、zone_follow、zone_radius_mul、zone_slow；傳說詞綴 lg_holy_echo `echo`（秒數後原地再放一次 50% 傷害、不回血）。
