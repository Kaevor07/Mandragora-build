import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import './Layout.css'

/**
 * Shared page layout: header, page content, footer.
 * The current page is rendered in place of <Outlet />.
 */
function Layout() {
  return (
    <div className="site">
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
