import type { Provenance } from '../types/provenance'

/** A numeric game rule, with its provenance. `value` is null while unknown. */
export interface GameRule {
  value: number | null
  provenance: Provenance
}

/**
 * Build-related game rules. Unknown values are `null` on purpose:
 * the planner must not enforce limits that have not been verified.
 */
export const GAME_RULES = {
  /** Level from which other classes' trees can be unlocked. */
  crossClassUnlockLevel: {
    value: 15,
    provenance: { status: 'official-preview', sources: ['dev-diary-2'] },
  },
  /** Unique Talents (big nodes) per class tree. */
  talentsPerClass: {
    value: 16,
    provenance: { status: 'official-preview', sources: ['dev-diary-2'] },
  },
  /** Max points on a Choice Node (3rd point grants the completion bonus). */
  choiceNodeMaxPoints: {
    value: 3,
    provenance: { status: 'official-preview', sources: ['dev-diary-2'] },
  },
  /** Active Skill Sets available. */
  skillSets: {
    value: 2,
    provenance: { status: 'official-preview', sources: ['dev-diary-3'] },
  },
  /** Active Skills per set (official total is 6 across 2 sets). */
  skillsPerSet: {
    value: 3,
    provenance: {
      status: 'official-preview',
      sources: ['dev-diary-3'],
      note: 'Inferred from "up to 6 Active Skills" across 2 sets.',
    },
  },
  /** Ring slots. */
  ringSlots: {
    value: 4,
    provenance: { status: 'official-preview', sources: ['dev-diary-1'] },
  },
  /** Maximum character level. */
  maxLevel: {
    value: null,
    provenance: { status: 'placeholder', note: 'Not documented yet.' },
  },
  /** Talent Points gained per level (Offering Shrines also grant points). */
  talentPointsPerLevel: {
    value: null,
    provenance: { status: 'placeholder', note: 'Not documented yet.' },
  },
} satisfies Record<string, GameRule>
