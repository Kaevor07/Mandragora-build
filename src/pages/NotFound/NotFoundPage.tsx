import { Link } from 'react-router'
import { usePageTitle } from '../../components/common/usePageTitle'

/** Shown for any URL that does not match a known route. */
function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section className="page-placeholder">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </section>
  )
}

export default NotFoundPage
