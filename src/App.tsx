import airflowCat from '../svg/airflow-cat.svg'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Simulator from './pages/Simulator'

export default function App() {
  return (
    <BrowserRouter>
      <header className="top-bar">
        <img className="logo" src={airflowCat} alt="Airflow Simulator" />
        <button type="button" className="login-button">
          Log In
        </button>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/simulator" element={<Simulator />} />
      </Routes>
    </BrowserRouter>
  )
}
