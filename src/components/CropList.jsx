import { useEffect, useState } from 'react'
import sampleCrops from '../data/sampleCrops'
import loadJson from '../data/loadJson'
import cropNames from '../i18n/cropNames'
import './CropList.css'

// One photo for each category (the files are in public/images)
const photos = {
  Paddy: '/images/paddy.jpg',
  'Field Crops': '/images/field-crops.jpg',
  Vegetables: '/images/vegetables.jpg',
  'Root & Tuber Crops': '/images/root-crops.jpg',
  'Leafy Vegetables': '/images/leafy.jpg',
  Fruits: '/images/fruits.jpg',
}

function CropList({ t, language }) {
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

  // The crop name in the chosen language, if we have one
  const localName = (english) => cropNames[language]?.[english]

  const shownCrops = crops.filter(
    (crop) =>
      `${localName(crop.description) ?? ''} ${crop.description}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (category === 'All' || crop.category === category)
  )

  return (
    <section>
      <h2>{t.crops}</h2>
      {status === 'loading' && <p>{t.cropsLoading}</p>}
      {status === 'live' && <p>{t.live} {crops.length}</p>}
      {status === 'sample' && (
        <p><strong>{t.sample}</strong></p>
      )}

      <label>
        {t.search}:{' '}
        <input value={search} onChange={(e) => setSearch(e.target.value)} />
      </label>{' '}
      <label>
        {t.category}:{' '}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((name) => (
            <option key={name} value={name}>
              {t.categories[name] ?? name}
            </option>
          ))}
        </select>
      </label>

      {status !== 'loading' && shownCrops.length === 0 && <p>{t.none}</p>}

      <ul>
        {shownCrops.map((crop) => {
          const local = localName(crop.description)
          return (
            <li key={crop.id} className="crop-card" data-category={crop.category}>
              {photos[crop.category] && (
                <img className="crop-photo" src={photos[crop.category]} alt="" loading="lazy" />
              )}

              {/* 1. Crop name */}
              <h3>{local ?? crop.description}</h3>
              {local && <p className="crop-english">{crop.description}</p>}

              {/* 2. Scientific (biological) name */}
              {crop.scientificName && (
                <p className="crop-detail">
                  <span>{t.scientific}</span>
                  <em>{crop.scientificName}</em>
                </p>
              )}

              {/* 3. Category */}
              <p className="crop-detail">
                <span>{t.category}</span>
                <strong className="crop-badge">{t.categories[crop.category] ?? crop.category}</strong>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default CropList
