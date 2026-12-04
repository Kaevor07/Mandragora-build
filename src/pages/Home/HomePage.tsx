import { Link } from 'react-router'
import { usePageTitle } from '../../components/common/usePageTitle'

/**
 * Home page: short introduction and a call to action to the build planner.
 * News / featured builds may be added in a later phase.
 */
function HomePage() {
  usePageTitle()

  return (
    <section className="home">
      <h1>Mandragora Build</h1>
      <p>
        Create, save and share builds for Mandragora: Whispers of the Witch
        Tree.
      </p>
      <p>
        <Link to="/builds" className="button">
          Create a build
        </Link>
      </p>
      <p className="page-status">Under construction.</p>
    </section>
  )
}

export default HomePage
