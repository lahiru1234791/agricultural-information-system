import { useEffect, useState } from 'react'
import loadJson from '../data/loadJson'
import cropNames from '../i18n/cropNames'

// The "Choose a crop" drop-down list above a chart
function CropSelect({ t, language, value, onChange }) {
  const [crops, setCrops] = useState([])

  useEffect(() => {
    loadJson('/api/crops') // already loaded, so no new request
      .then((result) => setCrops(result.crops))
      .catch(() => {}) // the chart still shows paddy
  }, [])

  if (crops.length === 0) return null

  return (
    <div className="toolbar">
      <label>
        {t.chooseCrop}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {crops.map((crop) => (
            <option key={crop.id} value={crop.id}>
              {cropNames[language]?.[crop.description] ?? crop.description}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default CropSelect
