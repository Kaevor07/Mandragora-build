/**
 * Links shown in the main navigation, in display order.
 * The site is focused on one tool: creating, saving and sharing builds.
 */
export interface NavLinkItem {
  /** Route path (relative to the hash router root). */
  path: string
  /** Label shown in the menu. */
  label: string
}

export const NAV_LINKS: NavLinkItem[] = [{ path: '/builds', label: 'Builds' }]
