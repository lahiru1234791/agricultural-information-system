import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'

function HistoryChart({ t }) {
  const [seasons, setSeasons] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    loadJson('/api/history')
      .then((result) => {
        setSeasons(result.seasons)
        setStatus('live')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <section id="history" className="panel">
      <h2>{t.history}</h2>
      <p>{t.unit}</p>
      {status === 'loading' && <p>{t.historyLoading}</p>}
      {status === 'error' && (
        <div role="alert">
          <p>{t.historyError}</p>
          <button onClick={() => window.location.reload()}>{t.retry}</button>
        </div>
      )}
      {status === 'live' && (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={seasons}>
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
