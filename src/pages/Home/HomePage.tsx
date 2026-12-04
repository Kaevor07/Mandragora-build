import { Link } from 'react-router'
import { NAV_LINKS } from '../../components/navigation/navLinks'
import { usePageTitle } from '../../components/common/usePageTitle'

/**
 * Home page.
 *
 * Short introduction and quick access to every section.
 * News / featured content will be added in a later phase.
 */
function HomePage() {
  usePageTitle()

  return (
    <div className="home">

      <section className="home__intro">
        <h1>Mandragora Build</h1>
        <p>Community compendium for Mandragora: Whispers of the Witch Tree.</p>
        <p className="home__status">Under construction.</p>
      </section>

      <section aria-labelledby="home-sections-title">
        <h2 id="home-sections-title">Sections</h2>
        <ul className="home__sections">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <Link to={link.path} className="home__card">
                <span className="home__card-title">{link.label}</span>
                <span className="home__card-text">{link.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HomePage
