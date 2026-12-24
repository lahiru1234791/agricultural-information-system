import { useEffect, useState } from 'react'
import Icon from './Icon'
import loadJson from '../data/loadJson'
import ErrorCard from './ErrorCard'

// Four summary boxes under the banner.
// loadJson remembers answers, so this adds no extra requests.
function Stats({ t }) {
  const [numbers, setNumbers] = useState({})
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0) // goes up when "Try again" is pressed

  useEffect(() => {
    const count = (url, key) =>
      loadJson(url)
        .then((result) => setNumbers((old) => ({ ...old, [key]: result[key].length })))
        .catch(() => setFailed(true)) // the box keeps showing a dash

    count('/api/crops', 'crops')
    count('/api/categories', 'categories')
    count('/api/districts', 'districts')
    count('/api/history', 'seasons')
  }, [tries])

  const retry = () => {
    setFailed(false)
    setTries(tries + 1)
  }

  const boxes = [
    ['crops', numbers.crops, t.statCrops],
    ['categories', numbers.categories, t.statCategories],
    ['districts', numbers.districts, t.statDistricts],
    ['calendar', numbers.seasons, t.statSeasons],
  ]

  return (
    <>
      <div className="stats">
        {boxes.map(([icon, number, label]) => (
          <div className="stat" key={label}>
            <span className="stat-icon"><Icon name={icon} size={26} /></span>
            <strong>{number ?? '–'}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      {failed && <ErrorCard t={t} message={t.statsError} onRetry={retry} />}
    </>
  )
}

export default Stats
