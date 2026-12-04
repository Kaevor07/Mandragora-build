import { useState } from 'react'
import { NavLink } from 'react-router'
import { NAV_LINKS } from './navLinks'
import './MainNav.css'

/**
 * Main navigation menu.
 *
 * - Desktop / tablet: links are always visible in a row.
 * - Mobile: links are hidden behind a toggle button.
 */
function MainNav() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="main-nav" aria-label="Main">
      <button
        type="button"
        className="main-nav__toggle"
        aria-expanded={isOpen}
        aria-controls="main-nav-list"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="main-nav__toggle-icon" aria-hidden="true" />
        Menu
      </button>

      <ul
        id="main-nav-list"
        className={`main-nav__list${isOpen ? ' main-nav__list--open' : ''}`}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `main-nav__link${isActive ? ' main-nav__link--active' : ''}`
              }
              onClick={closeMenu}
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
