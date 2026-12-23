import { useEffect, useState } from 'react'
import sampleCrops from '../data/sampleCrops'
import loadJson from '../data/loadJson'

function CropList() {
  const [crops, setCrops] = useState([])
  const [categoryNames, setCategoryNames] = useState([])
  const [status, setStatus] = useState('loading')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  // Load the data once, when the page opens
  useEffect(() => {
    Promise.all([loadJson('/api/crops'), loadJson('/api/categories')])
      .then(([cropResult, categoryResult]) => {
        setCrops(cropResult.crops)
        setCategoryNames(categoryResult.categories.map((item) => item.description))
        setStatus('live')
      })
      .catch(() => {
        setCrops(sampleCrops)
        setCategoryNames([...new Set(sampleCrops.map((crop) => crop.category))])
        setStatus('sample')
      })
  }, [])

  const categories = ['All', ...categoryNames]

  const shownCrops = crops.filter(
    (crop) =>
      crop.description.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || crop.category === category)
  )

  return (
    <section>
      <h2>Crops</h2>
      {status === 'loading' && <p>Loading crops...</p>}
      {status === 'live' && <p>Live data: {crops.length} crops</p>}
      {status === 'sample' && (
        <p><strong>Sample data (not live). Live data could not be loaded.</strong></p>
      )}

      <label>
        Search:{' '}
        <input value={search} onChange={(e) => setSearch(e.target.value)} />
      </label>{' '}
      <label>
        Category:{' '}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      {status !== 'loading' && shownCrops.length === 0 && <p>No crops found.</p>}

      <ul>
        {shownCrops.map((crop) => (
          <li key={crop.id}>
            {crop.description}
            {crop.scientificName && <> (<em>{crop.scientificName}</em>)</>}, {crop.category}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CropList
