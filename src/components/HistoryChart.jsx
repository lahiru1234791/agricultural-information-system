import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'
import cropNames from '../i18n/cropNames'

function HistoryChart({ t, language }) {
  const [crops, setCrops] = useState([])
  const [cropId, setCropId] = useState('1') // 1 is paddy
  const [answer, setAnswer] = useState({}) // what the API said for one crop

  // The names for the drop-down list (already loaded by the crop cards)
  useEffect(() => {
    loadJson('/api/crops')
      .then((result) => setCrops(result.crops))
      .catch(() => {}) // paddy still works without the list
  }, [])

  // Ask for one crop's history only when it is chosen
  useEffect(() => {
    const url = cropId === '1' ? '/api/history' : `/api/history/${cropId}`
    loadJson(url)
      .then((result) => setAnswer({ cropId, seasons: result.seasons }))
      .catch(() => setAnswer({ cropId, failed: true }))
  }, [cropId])

  const loading = answer.cropId !== cropId

  return (
    <section id="history" className="panel">
      <h2>{t.history}</h2>

      {crops.length > 0 && (
        <div className="toolbar">
          <label>
            {t.chooseCrop}
            <select value={cropId} onChange={(e) => setCropId(e.target.value)}>
              {crops.map((crop) => (
                <option key={crop.id} value={crop.id}>
                  {cropNames[language]?.[crop.description] ?? crop.description}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <p>{t.unit}</p>
      {loading && <p>{t.historyLoading}</p>}
      {!loading && answer.failed && (
        <div role="alert">
          <p>{t.historyError}</p>
          <button onClick={() => window.location.reload()}>{t.retry}</button>
        </div>
      )}
      {!loading && answer.seasons?.length === 0 && <p>{t.noHistory}</p>}
      {!loading && answer.seasons?.length > 0 && (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={answer.seasons}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="season" />
            <YAxis width={80} />
            <Tooltip />
            <Legend />
            <Bar dataKey="yala" name={t.yala} fill="#d97706" />
            <Bar dataKey="maha" name={t.maha} fill="#2f6b2f" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}

export default HistoryChart
