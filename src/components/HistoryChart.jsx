import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'

function HistoryChart() {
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
    <section>
      <h2>Paddy history</h2>
      {status === 'loading' && <p>Loading paddy history...</p>}
      {status === 'error' && <p>Paddy history could not be loaded. Please try again later.</p>}
      {status === 'live' && (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={seasons}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="season" />
            <YAxis width={80} />
            <Tooltip />
            <Legend />
            <Bar dataKey="yala" name="Yala" fill="#d97706" />
            <Bar dataKey="maha" name="Maha" fill="#2f6b2f" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}

export default HistoryChart