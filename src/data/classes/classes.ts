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
 * Order of the class tabs above the talent tree (Q / E to cycle), as seen
 * on official screenshots. Since trees are joined at their sides, this is
 * likely the adjacency order (wrapping around: Flameweaver ↔ Vanguard,
 * consistent with "move left to the Flameweaver tree" in Dev Diary #2).
 */
export const CLASS_TREE_ORDER: { order: ClassId[]; provenance: Provenance } = {
  order: [
    'vanguard',
    'vindicator',
    'wyldwarden',
    'nightshade',
    'spellbinder',
    'flameweaver',
  ],
  provenance: {
    status: 'official-preview',
    sources: ['dev-diary-2-screenshots', 'dev-diary-2'],
    note: 'Inferred from tab icons (Astral star, tree, poison skull, Chaos burst, flame) and their link to adjacency is assumed. To confirm in game.',
  },
}

/**
 * The six classes. Names are official; summaries paraphrase official texts.
 * Listed alphabetically; see CLASS_TREE_ORDER for the in-game order.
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
