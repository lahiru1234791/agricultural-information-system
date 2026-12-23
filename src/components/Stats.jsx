import { useEffect, useState } from 'react'
import loadJson from '../data/loadJson'

// Four summary boxes under the banner.
// loadJson remembers answers, so this adds no extra requests.
function Stats({ t }) {
  const [numbers, setNumbers] = useState({})

  useEffect(() => {
    const count = (url, key) =>
      loadJson(url)
        .then((result) => setNumbers((old) => ({ ...old, [key]: result[key].length })))
        .catch(() => {}) // the box keeps showing a dash

    count('/api/crops', 'crops')
    count('/api/categories', 'categories')
    count('/api/districts', 'districts')
    count('/api/history', 'seasons')
  }, [])

  const boxes = [
    ['🌱', numbers.crops, t.statCrops],
    ['🗂️', numbers.categories, t.statCategories],
    ['📍', numbers.districts, t.statDistricts],
    ['📅', numbers.seasons, t.statSeasons],
  ]

  return (
    <div className="stats">
      {boxes.map(([icon, number, label]) => (
        <div className="stat" key={label}>
          <span className="stat-icon" aria-hidden="true">{icon}</span>
          <strong>{number ?? '–'}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default Stats
