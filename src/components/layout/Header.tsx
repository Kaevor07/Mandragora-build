import { Link } from 'react-router'
import MainNav from '../navigation/MainNav'

/** Site header: logo/title (link to home) and main navigation. */
function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand">
          Mandragora Build
        </Link>
        <MainNav />
      </div>
    </header>
  )
}

export default Header
