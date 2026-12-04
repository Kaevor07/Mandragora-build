/**
 * Main site sections, in display order.
 * Single source of truth for the header menu and the home page quick links.
 */
export interface NavLinkItem {
  /** Route path (relative to the hash router root). */
  path: string
  /** Label shown in the menu. */
  label: string
  /** One-line description, used on the home page. */
  description: string
}

export const NAV_LINKS: NavLinkItem[] = [
  {
    path: '/builds',
    label: 'Builds',
    description: 'Create, save and share character builds.',
  },
  {
    path: '/classes',
    label: 'Classes',
    description: 'Playable classes and their talent trees.',
  },
  {
    path: '/equipment',
    label: 'Equipment',
    description: 'Weapons, armor, accessories and their effects.',
  },
  {
    path: '/compendium',
    label: 'Compendium',
    description: 'Reference for the world, enemies and items.',
  },
  {
    path: '/guides',
    label: 'Guides',
    description: 'Tips and walkthroughs from the community.',
  },
]
