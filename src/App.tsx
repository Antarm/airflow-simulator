import { lazy, Suspense } from 'react'
import airflowCat from '../svg/airflow-cat.svg'

const TowerPreview = lazy(() => import('./TowerPreview'))

export default function App() {
  return (
    <>
      <header className="top-bar">
        <img className="logo" src={airflowCat} alt="Airflow Simulator" />
        <button type="button" className="login-button">
          Log In
        </button>
      </header>
      <main>
        <div className="intro">
          <h1>
            DON'T LET YOUR PC <span>suffocate.</span>
          </h1>
          <p>
            Should that top fan pull air in or push it out? We built
            AirFlow to help you compare fan layouts and see how air moves
            through your case before you pick up a screwdriver.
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
          <button type="button" className="open-button">
            Open AirFlow in your browser
          </button>
          <button type="button" className="download-button">
            Download for Windows
          </button>
        </div>
      </main>
    </>
  )
}
