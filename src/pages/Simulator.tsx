import { useState } from 'react'
import './Simulator.css'

const parts = [
  ['Case', 'M5 2h14v20H5zM5 7h14M8 4.5h3M16 4.5h.1M12 10a4.5 4.5 0 1 0 .01 0Z'],
  ['Motherboard', 'M2 2h20v20H2zM6 6h7v7H6zM17 6v7M6 17h8M18 17h.1'],
  [
    'CPU',
    'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  ],
  [
    'CPU cooler',
    'M3 5h18v12H3zM3 9h18M3 13h18M7 2v3m5-3v3m5-3v3M7 17v2q0 3 3 3h4q3 0 3-3v-2',
  ],
  ['RAM', 'M2 6h20v10H2zM5 16v3h5v-3m4 0v3h5v-3M6 10v2m4-2v2m4-2v2m4-2v2'],
  [
    'GPU',
    'M1 4h2v16M3 6h19v11H3m4 0v3h9v-3M8 9a2.5 2.5 0 1 0 .01 0ZM17 9a2.5 2.5 0 1 0 .01 0Z',
  ],
  ['Storage', 'M4 2h16v20H4zM12 5a5 5 0 1 0 5 5q0-5-5-5ZM12 10l5 5M8 19h8'],
  ['Power supply', 'M2 4h20v16H2zM9 8a4 4 0 1 0 .01 0ZM17 9h2m-2 6h2'],
  [
    'Case fans',
    'M12 10C7 4 14 0 16 4q2 4-2 7C20 6 24 13 20 16q-4 2-7-2C18 20 11 24 8 20q-2-4 2-7C4 18 0 11 4 8q4-2 8 2ZM12 10a2 2 0 1 0 .01 0Z',
  ],
] as const

export default function Simulator() {
  const [active, setActive] = useState(0)

  return (
    <div className="simulator">
      <div
        className="part-tabs"
        role="tablist"
        aria-orientation="vertical"
        aria-label="PC parts"
      >
        {parts.map(([name, path], index) => (
          <button
            key={name}
            id={`part-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls="part-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const count = parts.length
              let next: number
              switch (event.key) {
                case 'ArrowDown':
                  next = (index + 1) % count
                  break
                case 'ArrowUp':
                  next = (index + count - 1) % count
                  break
                case 'Home':
                  next = 0
                  break
                case 'End':
                  next = count - 1
                  break
                default:
                  return
              }
              event.preventDefault()
              setActive(next)
              document.getElementById(`part-${next}`)?.focus()
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={path} />
            </svg>
            {name}
          </button>
        ))}
      </div>
      <div
        id="part-panel"
        role="tabpanel"
        aria-labelledby={`part-${active}`}
        tabIndex={0}
      >
        <h1>{parts[active]?.[0]}</h1>
      </div>
    </div>
  )
}
