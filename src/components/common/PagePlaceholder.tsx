import { usePageTitle } from './usePageTitle'

interface PagePlaceholderProps {
  title: string
  description: string
}

/**
 * Temporary content for sections that are not built yet.
 * Also sets the browser tab title.
 */
function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  usePageTitle(title)

  return (
    <section className="page-placeholder">
      <h1>{title}</h1>
      <p>{description}</p>
      <p className="page-placeholder__status">
        This section is under construction.
      </p>
    </section>
  )
}

export default PagePlaceholder
