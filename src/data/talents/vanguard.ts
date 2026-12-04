import type { TalentTree } from '../../types/talents'
import type { Provenance } from '../../types/provenance'

/**
 * Vanguard talent tree — partial data.
 *
 * Known: the Starting Node and 11 of the 16 Talents (big nodes).
 * Unknown: the 5 other Talents, all Attribute / Choice Nodes, the layout
 * (positions and links). Those are left out rather than guessed.
 *
 * Text quality is recorded in each node's provenance note:
 * - "In-game text": read on an official in-game screenshot.
 * - "Dev diary text": quoted from the official dev diary.
 * - "Summary only": the dev diary only describes the effect; numbers or
 *   wording may be incomplete. Must be checked in game.
 *
 * Source material is pre-release (Dec 2024): status stays `official-preview`.
 */

const IN_GAME: Provenance = {
  status: 'official-preview',
  sources: ['dev-diary-2-screenshots'],
  note: 'In-game text (pre-release screenshot).',
}

const DEV_DIARY: Provenance = {
  status: 'official-preview',
  sources: ['dev-diary-2', 'dev-diary-2-screenshots'],
  note: 'Dev diary text.',
}

const SUMMARY_ONLY: Provenance = {
  status: 'official-preview',
  sources: ['dev-diary-2-screenshots'],
  note: 'Summary only: exact in-game text and values not available.',
}

export const VANGUARD_TREE: TalentTree = {
  classId: 'vanguard',
  nodes: [
    {
      id: 'vanguard.combat-mastery',
      kind: 'start',
      classId: 'vanguard',
      name: 'Combat Mastery',
      description: 'Allows you to wield Tower Shields.',
      cost: 1,
      links: [],
      provenance: IN_GAME,
    },

    // Talents with in-game text
    {
      id: 'vanguard.lifeblood-surge',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Lifeblood Surge',
      description:
        'Killing an enemy generates 20 Adrenaline and restores 5% of your missing Health.',
      cost: 1,
      links: [],
      provenance: IN_GAME,
    },
    {
      id: 'vanguard.warlord',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Warlord',
      description:
        'While in combat, you generate 1 Adrenaline per second for each nearby enemy.',
      cost: 1,
      links: [],
      provenance: IN_GAME,
    },
    {
      id: 'vanguard.enhanced-endurance',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Enhanced Endurance',
      description:
        'Increases Stamina Regeneration by 15% and maximum Stamina by 10%.',
      cost: 1,
      links: [],
      provenance: IN_GAME,
    },
    {
      id: 'vanguard.versatility',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Versatility',
      description:
        'Not wearing a Shield increases your Magic Resistances by 10%. Wearing a Shield increases your Physical damage dealt by 5%.',
      cost: 1,
      links: [],
      provenance: IN_GAME,
    },

    // Talents with dev diary text
    {
      id: 'vanguard.deep-wounds',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Deep Wounds',
      description:
        'Increases your Bleed Chance by 5% and extends the duration of Bleed effects by 3 seconds.',
      links: [],
      provenance: DEV_DIARY,
    },
    {
      id: 'vanguard.veteran',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Veteran',
      description:
        'Each enemy you kill permanently increases your maximum Health by 0.01%, up to a total of 10%.',
      links: [],
      provenance: DEV_DIARY,
    },
    {
      id: 'vanguard.initiative',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Initiative',
      description:
        'Automatically fills your Adrenaline to 20 when entering combat.',
      links: [],
      provenance: DEV_DIARY,
    },

    // Talents known only from a summary
    {
      id: 'vanguard.armor-breaker',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Armor Breaker',
      description:
        'Weapon attacks can break Armor Fragments off the target, permanently reducing its Armor; picking fragments up grants you Armor (stacking).',
      links: [],
      provenance: SUMMARY_ONLY,
    },
    {
      id: 'vanguard.revenge',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Revenge',
      description:
        'Generates 5 Adrenaline when you get hit, and boosts your next damage after a successful defend or parry.',
      links: [],
      provenance: SUMMARY_ONLY,
    },
    {
      id: 'vanguard.blood-craze',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Blood Craze',
      description: 'Heals you whenever your Bleed effect damages an enemy.',
      links: [],
      provenance: SUMMARY_ONLY,
    },
    {
      id: 'vanguard.eternal-rage',
      kind: 'talent',
      classId: 'vanguard',
      name: 'Eternal Rage',
      description: 'Increases your damage while at Maximum Adrenaline.',
      links: [],
      provenance: SUMMARY_ONLY,
    },
  ],
}
