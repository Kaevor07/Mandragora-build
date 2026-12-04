import type { ClassId } from '../../types/game'
import type { Provenance } from '../../types/provenance'

export interface GameClass {
  id: ClassId
  name: string
  /** Short summary paraphrased from official descriptions. */
  summary: string
  provenance: Provenance
}

/**
 * The six classes. Names are official; summaries paraphrase official texts.
 * Order is alphabetical: the in-game arrangement of the joined trees
 * (which classes are adjacent) is not documented yet.
 */
export const CLASSES: GameClass[] = [
  {
    id: 'flameweaver',
    name: 'Flameweaver',
    summary: 'Masters of fire who wield one-handed weapons.',
    provenance: { status: 'official-preview', sources: ['xbox-combat-guide'] },
  },
  {
    id: 'nightshade',
    name: 'Nightshade',
    summary: 'Stealthy assassin using poison and dual-wield daggers.',
    provenance: { status: 'official-preview', sources: ['xbox-combat-guide'] },
  },
  {
    id: 'spellbinder',
    name: 'Spellbinder',
    summary: 'Fragile ranged caster focused on Chaos magic.',
    provenance: {
      status: 'official-preview',
      sources: ['dev-diary-3', 'xbox-combat-guide'],
    },
  },
  {
    id: 'vanguard',
    name: 'Vanguard',
    summary:
      'Melee class focused on heavy armor, with shields or two-handed weapons.',
    provenance: {
      status: 'official-preview',
      sources: ['dev-diary-3', 'xbox-combat-guide'],
    },
  },
  {
    id: 'vindicator',
    name: 'Vindicator',
    summary: 'Commands celestial energies.',
    provenance: { status: 'official-preview', sources: ['xbox-combat-guide'] },
  },
  {
    id: 'wyldwarden',
    name: 'Wyldwarden',
    summary: 'Bonds with the forces of nature.',
    provenance: { status: 'official-preview', sources: ['xbox-combat-guide'] },
  },
]
