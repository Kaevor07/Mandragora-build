import type { AttributeId, DamageType, ScalingRank, StatModifier } from './game'
import type { Provenance } from './provenance'

/**
 * Equipment model (official, Dev Diary #1):
 * two weapon sets (main hand + off-hand), five armor slots, four rings.
 */

export type ArmorSlot = 'head' | 'body' | 'hands' | 'legs' | 'back'

/** Kind of item, used to know which slots it can go into. */
export type ItemCategory =
  | 'weapon' // main hand (one-handed or two-handed)
  | 'offhand' // shields and relics
  | 'armor'
  | 'ring'

interface ItemBase {
  id: string
  name: string
  category: ItemCategory
  /** Weight counted against Equip Load. */
  weight?: number
  /** Fixed bonuses granted by the item (gear has predefined stats). */
  modifiers: StatModifier[]
  provenance: Provenance
}

export interface WeaponItem extends ItemBase {
  category: 'weapon'
  /** Weapon type id, e.g. "1h-mace", "greatsword" (list kept in data). */
  weaponType: string
  /** Two-handed weapons leave no room for an off-hand item. */
  twoHanded: boolean
  damage: { type: DamageType; value: number }[]
  scaling: { attribute: AttributeId; rank: ScalingRank }[]
  /** Attacks per second. */
  speed?: number
  /** Poise removed from the enemy per hit. */
  stagger?: number
  /** Multiplier applied to the base stamina cost of attacks. */
  staminaCostMultiplier?: number
}

export interface OffhandItem extends ItemBase {
  category: 'offhand'
  /** e.g. "light-shield", "tower-shield", "fire-relic". */
  offhandType: string
}

export interface ArmorItem extends ItemBase {
  category: 'armor'
  slot: ArmorSlot
  /** e.g. "cloth", "leather", "mail", "plate" (to be confirmed). */
  armorType?: string
  armor?: number
  poise?: number
}

export interface RingItem extends ItemBase {
  category: 'ring'
}

export type Item = WeaponItem | OffhandItem | ArmorItem | RingItem

/** An enchant applied to an item (Occultist enchants, Runestones). */
export interface Enchant {
  id: string
  name: string
  /** Item categories / armor slots this enchant can be applied to. */
  appliesTo: (ItemCategory | ArmorSlot)[]
  modifiers: StatModifier[]
  provenance: Provenance
}
