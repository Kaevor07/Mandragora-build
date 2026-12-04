import { usePageTitle } from '../../components/common/usePageTitle'

/**
 * Builds page — home of the build planner.
 *
 * A build combines class choices (builds can be hybrid across classes)
 * and equipment, so both live here rather than on separate pages.
 * Each block is a placeholder until the planner is built.
 */
function BuildsPage() {
  usePageTitle('Builds')

  return (
    <div className="builds">
      <header className="builds__header">
        <h1>Build Planner</h1>
        <p>Create, save and share your builds.</p>
        <p className="page-status">This section is under construction.</p>
      </header>

      <div className="builds__panels">
        <section className="builds__panel" aria-labelledby="builds-classes">
          <h2 id="builds-classes">Classes &amp; talents</h2>
          <p className="page-status">Coming soon.</p>
        </section>

        <section className="builds__panel" aria-labelledby="builds-equipment">
          <h2 id="builds-equipment">Equipment</h2>
          <p className="page-status">Coming soon.</p>
        </section>
      </div>
    </div>
  )
}

export default BuildsPage
