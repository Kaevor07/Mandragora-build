import { HashRouter, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import HomePage from './pages/Home/HomePage'
import BuildsPage from './pages/Builds/BuildsPage'
import NotFoundPage from './pages/NotFound/NotFoundPage'

/**
 * Root component: declares every route of the site.
 *
 * HashRouter is used because GitHub Pages only serves static files:
 * URLs look like `/Mandragora-build/#/builds`, so reloading or sharing
 * any page always works without server-side configuration.
 */
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="builds" element={<BuildsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
