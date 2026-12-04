/**
 * Core game vocabulary: classes, damage types, status effects, stats.
 * See docs/game-mechanics.md for the sources behind each list.
 */

/** The six playable classes (official). */
export type ClassId =
  | 'vanguard'
  | 'flameweaver'
  | 'spellbinder'
  | 'nightshade'
  | 'wyldwarden'
  | 'vindicator'

/** Physical + the six Magic damage types (official, Dev Diary #4). */
export type DamageType =
  | 'physical'
  | 'astral'
  | 'chaos'
  | 'fire'
  | 'wyld'
  | 'frost'
  | 'void'

/** Status effects (official, Dev Diary #4). Void has none. */
export type StatusEffect =
  | 'bleed'
  | 'poison'
  | 'lightbrand'
  | 'weakness'
  | 'burn'
  | 'root'
  | 'chill'
  | 'frozen'

/**
 * Attributes named by the developers (Dev Diaries #1, #2, #4).
 * How players gain them (level-up allocation vs talent nodes vs gear)
 * is not fully documented yet — see docs/game-mechanics.md.
 */
export type AttributeId =
  | 'strength'
  | 'dexterity'
  | 'spirit'
  | 'power'
  | 'constitution'
  | 'defense'
  | 'vigor'
  | 'endurance'
  | 'knowledge'

/** Character resources used by skills (official, Dev Diary #3). */
export type ResourceId = 'health' | 'stamina' | 'mana' | 'adrenaline'

/**
 * Any stat a talent, item or enchant can modify.
 * Uses string ids so new stats from verified data can be added
 * without changing the type; known ids are listed for autocompletion.
 */
export type StatId =
  | AttributeId
  | 'physicalCritChance'
  | 'magicCritChance'
  | 'allCritChance'
  | 'critDamage'
  | 'armor'
  | 'poise'
  | 'equipLoad'
  | 'maxHealth'
  | 'maxStamina'
  | 'maxMana'
  | 'adrenalineCost'
  | 'bleedChance'
  | `${DamageType}Resistance`
  | (string & {})

/** A single bonus, e.g. +5 Strength or +1% Bleed Chance. */
export interface StatModifier {
  stat: StatId
  value: number
  /** `flat` adds the value; `percent` is a percentage bonus. */
  kind: 'flat' | 'percent'
}

/** Attribute scaling rank shown on weapons (official: D to S+). */
export type ScalingRank = 'D' | 'C' | 'B' | 'A' | 'S' | 'S+'
