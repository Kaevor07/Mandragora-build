import { useEffect } from 'react'

const SITE_NAME = 'Mandragora Build'

/**
 * Sets the browser tab title for the current page.
 * Pass no title for the home page (shows the site name only).
 */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME
  }, [title])
}
