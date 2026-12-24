import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'
import cropNames from '../i18n/cropNames'
import ErrorCard from './ErrorCard'

function RegionChart({ t, language }) {
  const [rows, setRows] = useState([])
  const [status, setStatus] = useState('loading')
  const [season, setSeason] = useState('Yala')
  const [tries, setTries] = useState(0) // goes up when "Try again" is pressed

  useEffect(() => {
    loadJson('/api/regions')
      .then((result) => {
        setRows(result.rows)
        setStatus('live')
      })
      .catch(() => setStatus('error'))
  }, [tries])

  const retry = () => {
    setStatus('loading')
    setTries(tries + 1)
  }

  // Only the chosen season, with crop names in the chosen language
  const shown = rows
    .filter((row) => row.season === season)
    .map((row) => ({ ...row, crop: cropNames[language]?.[row.crop] ?? row.crop }))

  return (
    <section id="regions" className="panel">
      <h2>{t.regions}</h2>

      <div className="toolbar">
        <label>
          {t.season}
          <select value={season} onChange={(e) => setSeason(e.target.value)}>
            <option value="Yala">{t.yala}</option>
            <option value="Maha">{t.maha}</option>
          </select>
        </label>
      </div>

      <p>{t.unit}</p>
      {status === 'loading' && <p>{t.regionsLoading}</p>}
      {status === 'error' && (
        <ErrorCard t={t} message={t.regionsError} onRetry={retry} />
      )}
      {status === 'live' && (
        <ResponsiveContainer width="100%" height={shown.length * 48 + 70}>
          <BarChart data={shown} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="crop" width={115} interval={0} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend verticalAlign="top" />
            <Bar dataKey="upcountry" name={t.upcountry} fill="#2f6b2f" />
            <Bar dataKey="lowcountry" name={t.lowcountry} fill="#d97706" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}

export default RegionChart
