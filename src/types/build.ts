import type { ArmorSlot } from './equipment'
import type { ClassId } from './game'

/**
 * A player build: everything needed to save it locally or share it by URL.
 * Stores only ids and choices — all names and numbers come from game data,
 * so a build stays small and follows data corrections automatically.
 */

/** Bumped whenever the Build shape changes, so old saved/shared builds can be migrated. */
export const BUILD_FORMAT_VERSION = 1

/** One slot holding an item and an optional enchant (ids into game data). */
export interface EquippedItem {
  itemId: string
  enchantId?: string
}

export interface WeaponSet {
  mainHand?: EquippedItem
  /** Empty when the main-hand weapon is two-handed. */
  offHand?: EquippedItem
}

/** Rings: four slots (official). */
export type RingSlots = [
  EquippedItem | undefined,
  EquippedItem | undefined,
  EquippedItem | undefined,
  EquippedItem | undefined,
]

export interface BuildEquipment {
  /** Two weapon sets, switchable in combat (official). */
  weaponSets: [WeaponSet, WeaponSet]
  armor: Partial<Record<ArmorSlot, EquippedItem>>
  rings: RingSlots
}

/** Points spent on one talent tree node. */
export interface TalentAllocation {
  /** Number of points spent (1 for most nodes, up to 3 for Choice Nodes). */
  points: number
  /** For Choice Nodes: index of the selected option. */
  choice?: number
}

/**
 * Up to 6 Active Skills across 2 sets (official total).
 * 3 per set is inferred from that total — to be confirmed.
 */
export type SkillSet = (string | undefined)[]

export interface Build {
  formatVersion: number
  name: string
  /** Starting class (cannot be changed in game). */
  startingClass: ClassId
  /** Character level (affects available Talent Points; rules to be confirmed). */
  level: number
  /** Spent points, keyed by talent tree node id (any class's tree). */
  talents: Record<string, TalentAllocation>
  skillSets: [SkillSet, SkillSet]
  equipment: BuildEquipment
  notes?: string
}
