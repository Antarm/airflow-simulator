import { lazy, Suspense } from 'react'
import { Link } from 'react-router'

const TowerPreview = lazy(() => import('../TowerPreview'))

export default function Home() {
  return (
    <main>
      <div className="intro">
        <h1>
          DON'T LET YOUR PC <span>suffocate.</span>
        </h1>
        <p>
          Should that top fan pull air in or push it out? We built AirFlow to
          help you compare fan layouts and see how air moves through your case
          before you pick up a screwdriver.
        </p>
      </div>
      <Suspense
        fallback={
          <div className="tower-preview" aria-label="Loading PC model" />
        }
      >
        <TowerPreview />
      </Suspense>
      <div className="actions">
        <Link to="/simulator" className="open-button">
          Open AirFlow in your browser
        </Link>
        <button type="button" className="download-button">
          Download for Windows
        </button>
      </div>
    </main>
  )
}
