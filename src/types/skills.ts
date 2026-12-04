import type { ClassId, DamageType, ResourceId } from './game'
import type { Provenance } from './provenance'

/**
 * Active Skills (official, Dev Diary #3): combat skills and spells,
 * equipped in Active Skill Sets. How skills are learned and upgraded
 * is not documented yet.
 */
export interface ActiveSkill {
  id: string
  name: string
  /** Class the skill belongs to. */
  classId: ClassId
  /** Absent while no reliable description is available. */
  description?: string
  /** Resource consumed, if known (e.g. Adrenaline, Mana). */
  resource?: ResourceId
  damageTypes?: DamageType[]
  /** Weapon/item type required to use it (e.g. "shield", "two-handed"). */
  requires?: string
  provenance: Provenance
}
