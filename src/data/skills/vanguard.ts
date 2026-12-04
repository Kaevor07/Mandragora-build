import type { ActiveSkill } from '../../types/skills'
import type { Provenance } from '../../types/provenance'

/**
 * Vanguard Active Skills named in Dev Diary #3 ("numbers are not final").
 * No reliable descriptions yet: only names and stated requirements.
 * Most Vanguard Combat Skills consume Adrenaline (official).
 */
const DD3: Provenance = {
  status: 'official-preview',
  sources: ['dev-diary-3'],
  note: 'Name only; description and values to be checked in game.',
}

export const VANGUARD_SKILLS: ActiveSkill[] = [
  { id: 'vanguard.enrage', name: 'Enrage', classId: 'vanguard', provenance: DD3 },
  {
    id: 'vanguard.heavy-attack',
    name: 'Heavy Attack',
    classId: 'vanguard',
    provenance: DD3,
  },
  {
    id: 'vanguard.uppercut',
    name: 'Uppercut',
    classId: 'vanguard',
    provenance: DD3,
  },
  {
    id: 'vanguard.whirlwind',
    name: 'Whirlwind',
    classId: 'vanguard',
    requires: 'two-handed',
    provenance: DD3,
  },
  {
    id: 'vanguard.shield-charge',
    name: 'Shield Charge',
    classId: 'vanguard',
    requires: 'shield',
    provenance: DD3,
  },
  {
    id: 'vanguard.defend',
    name: 'Defend',
    classId: 'vanguard',
    requires: 'shield',
    provenance: DD3,
  },
  {
    id: 'vanguard.impale-execute',
    name: 'Impale & Execute',
    classId: 'vanguard',
    requires: 'greatsword',
    provenance: DD3,
  },
  {
    id: 'vanguard.sunder',
    name: 'Sunder',
    classId: 'vanguard',
    requires: 'greathammer',
    provenance: DD3,
  },
]
