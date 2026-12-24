import { useEffect, useState } from 'react'
import sampleCrops from '../data/sampleCrops'
import loadJson from '../data/loadJson'
import cropNames from '../i18n/cropNames'
import cropPhotos from '../data/cropPhotos'
import ErrorCard from './ErrorCard'
import './CropList.css'

// Used when a crop has no photo of its own (files in public/images)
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
  const [sort, setSort] = useState('default')
  const [varieties, setVarieties] = useState({})
  const [varietiesFailed, setVarietiesFailed] = useState(false)
  const [tries, setTries] = useState(0) // goes up when "Try again" is pressed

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
  }, [tries])

  // Varieties load separately, so the cards do not wait for them
  useEffect(() => {
    loadJson('/api/varieties')
      .then((result) => setVarieties(result.varieties))
      .catch(() => setVarietiesFailed(true))
  }, [tries])

  const retry = () => {
    setStatus('loading')
    setVarietiesFailed(false)
    setTries(tries + 1)
  }

  // A merged card such as "Nelli / Amla" collects the varieties of both names
  const varietiesOf = (cropName) =>
    cropName.split(' / ').flatMap((name) => varieties[name.trim().toLowerCase()] ?? [])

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

  // Sort a copy of the list by the name shown on the card
  if (sort !== 'default') {
    shownCrops.sort((a, b) => {
      const first = localName(a.description) ?? a.description
      const second = localName(b.description) ?? b.description
      return sort === 'az'
        ? first.localeCompare(second, language)
        : second.localeCompare(first, language)
    })
  }

  return (
    <section id="crops" className="panel">
      <h2>{t.crops}</h2>
      {status === 'loading' && <p>{t.cropsLoading}</p>}
      {status === 'live' && <p>{t.live} {crops.length}</p>}
      {status === 'sample' && (
        <>
          <ErrorCard t={t} message={t.cropsError} onRetry={retry} />
          <p><strong>{t.sample}</strong></p>
        </>
      )}

      {varietiesFailed && status === 'live' && (
        <ErrorCard t={t} message={t.varietiesError} onRetry={retry} />
      )}

      <div className="toolbar">
        <label>
          {t.search}:{' '}
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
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
        <label>
          {t.sort}:{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">{t.sortDefault}</option>
            <option value="az">{t.sortAZ}</option>
            <option value="za">{t.sortZA}</option>
          </select>
        </label>
      </div>

      {status !== 'loading' && shownCrops.length === 0 && <p>{t.none}</p>}

      <ul>
        {shownCrops.map((crop) => {
          const local = localName(crop.description)
          // Only keep the growing details that the API actually has
          const details = [
            [t.temperature, crop.temperature],
            [t.rainfall, crop.rainfall],
            [t.soilPh, crop.soilPh],
            [t.areas, crop.areas],
            [t.family, crop.family],
            [t.soil, crop.soil],
            [t.altitude, crop.altitude],
            [t.landPreparation, crop.landPreparation],
            [t.seed, crop.seed],
            [t.nursery, crop.nursery],
            [t.plantingTime, crop.plantingTime],
            [t.planting, crop.planting],
            [t.spacing, crop.spacing],
            [t.harvesting, crop.harvesting],
          ].filter(([, value]) => value)
          const cropVarieties = varietiesOf(crop.description)
          // Own photo first, then the category photo
          const photo =
            cropPhotos[`${crop.description}|${crop.category}`] ??
            cropPhotos[crop.description] ??
            photos[crop.category]
          return (
            <li key={crop.id} className="crop-card" data-category={crop.category}>
              {photo && (
                <img className="crop-photo" src={photo} alt="" loading="lazy" />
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

              {/* 4. Growing details, opened by clicking */}
              {details.length > 0 && (
                <details className="crop-more">
                  <summary>{t.details}</summary>
                  {details.map(([label, value]) => (
                    <p key={label} className="crop-detail">
                      <span>{label}</span>
                      {value}
                    </p>
                  ))}
                </details>
              )}
              {details.length === 0 && <p className="crop-english">{t.noDetails}</p>}

              {/* 5. Varieties of this crop */}
              {cropVarieties.length > 0 && (
                <details className="crop-more">
                  <summary>{t.varieties} ({cropVarieties.length})</summary>
                  <ul className="variety-list">
                    {cropVarieties.map((variety, index) => (
                      <li key={index}>
                        <strong>{variety.name}</strong>
                        {variety.note && <span>{variety.note}</span>}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default CropList
