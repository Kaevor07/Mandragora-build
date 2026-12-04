import { NavLink } from 'react-router'
import { NAV_LINKS } from './navLinks'
import './MainNav.css'

/**
 * Main navigation menu.
 * With only a few links it stays visible on every screen size.
 */
function MainNav() {
  return (
    <nav className="main-nav" aria-label="Main">
      <ul className="main-nav__list">
        {NAV_LINKS.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `main-nav__link${isActive ? ' main-nav__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default MainNav
