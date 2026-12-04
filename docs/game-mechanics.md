# Game mechanics reference

What the build planner relies on, with sources. **Nothing here is invented**: every fact links to a source, and unknowns are listed explicitly.

> All sources below are **official but published before or around release** (dev diaries, official guides). Details may have changed in the released game. Data from them is tagged `official-preview` in code until checked in-game (`confirmed`).

## Sources

| Id | Source |
|---|---|
| `dev-diary-1` | [Dev Diary #1 — Gear Progression](https://about.my.games/news/289) (2024-11-28) |
| `dev-diary-2` | [Dev Diary #2 — Talent Tree Progression](https://mandragoragame.com/news/dev-diary/talent-tree-progression/) |
| `dev-diary-3` | [Dev Diary #3 — Class Playstyles](https://mandragoragame.com/news/dev-diary/class-playstyles/) |
| `dev-diary-4` | [Dev Diary #4 — Damage Types and Effects](https://mandragoragame.com/news/dev-diary/damage-types-and-effects/) |
| `beginners-guide` | [Surviving Faelduum: A Beginner's Guide](https://about.my.games/news/388) (2025-06-13) |
| `xbox-combat-guide` | [Xbox Wire — combat guide](https://news.xbox.com/en-us/2025/04/17/mandragora-combat-guide/) (2025-04-17) |

Rejected: third-party guides whose content contradicts official sources (e.g. class/attribute names that do not exist in official material).

## Classes

Six classes: **Vanguard, Flameweaver, Spellbinder, Nightshade, Wyldwarden, Vindicator** (`xbox-combat-guide`).

- The starting class cannot be changed; builds become hybrid through the talent trees.

## Talent trees (`dev-diary-2`)

- One tree per class; the trees are **joined at their sides**.
- From **level 15**, other classes' trees can be unlocked, starting from their Starting Node → hybrid builds. The official guide recommends focusing on **two adjacent trees** (`beginners-guide`).
- Talent Points come from **leveling up** and **Offering Shrines**.
- The tree can be **fully reset**.
- Four node types:
  | Node | Size | Points | Effect |
  |---|---|---|---|
  | Starting Node | — | — | Unlocks an item type for that class (e.g. Vanguard → Tower Shields) |
  | Basic Attribute Node | small | 1 | Fixed bonus |
  | Choice Node (Offensive / Defensive / Utility / Critical) | medium | up to 3 | Pick 1 option; 3rd point grants an extra bonus |
  | Talent | big | — | Unique passive ability; **16 per class** |
- Choice Node options listed: Offensive (Strength, Dexterity, Spirit, Power), Defensive (Constitution, Defense, Vigor), Utility (Endurance, Knowledge, Constitution), Critical (Physical / Magic Critical Chance, Critical Damage).

## Active Skills (`dev-diary-3`)

- **2 Active Skill Sets**, up to **6 Active Skills** usable at once (3 per set is inferred).
- Skills can be upgraded later in the game (enhanced or new effects).
- Resources: Vanguard uses **Adrenaline** (and Stamina); Spellbinder uses **Mana** (no natural regeneration).

## Equipment (`dev-diary-1`)

- **2 weapon sets**, each with a Main hand and an Off-hand (weapons, shields or relics), switchable in combat.
- **5 armor slots**: Body, Head, Hands, Leggings, Back.
- **4 ring slots**.
- 1 Flask + 9 consumable slots (not part of the build model for now).
- Any class can learn any weapon type; equip load is limited by total weight.
- Weapons: damage by type, attribute **scaling rank D → S+** (`dev-diary-4`), speed, stagger, stamina cost multiplier.
- Armor: weight, poise, armor value.
- Enchants at the Occultist (Helm, Chest, Weapon); elemental Runestones as permanent enchants (`dev-diary-4`).
- "Over 350 items."

## Damage types and status effects (`dev-diary-4`)

| Damage type | Status effect |
|---|---|
| Physical | Bleed, Poison |
| Astral | Lightbrand |
| Chaos | Weakness |
| Fire | Burn |
| Wyld | Root |
| Frost | Chill → Frozen at 5 stacks |
| Void | — |

## Attributes

Named by the developers: Strength, Dexterity, Spirit, Power, Constitution, Defense, Vigor, Endurance, Knowledge.

- Constitution → Health; Defense → Physical & Magical resistances; Vigor → Equip Load (`dev-diary-1`); Knowledge → Max Mana (`dev-diary-2`).
- Physical damage scales with Strength or Dexterity; Magic damage with Power or Spirit (`dev-diary-4`).

## Unknown — to verify

- Max level, Talent Points per level, points from Offering Shrines.
- Respec cost and conditions.
- Which classes are adjacent (arrangement of the joined trees).
- Exact node layout, names and values of each tree.
- Whether attributes are also allocated directly on level-up (or only through talents/gear).
- How Active Skills are learned; skill list per class; upgrade system.
- Full weapon type list, armor type list, item rarity tiers.
- Full item list and stats.

These need either a reliable data source (e.g. a maintained wiki or data mined from the released game) or manual input.
