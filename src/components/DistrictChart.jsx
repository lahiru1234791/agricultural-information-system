import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'

function DistrictChart({ t }) {
  const [districts, setDistricts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    loadJson('/api/districts')
      .then((result) => {
        setDistricts(result.districts)
        setStatus('live')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <section id="districts" className="panel">
      <h2>{t.districts}</h2>
      <p>{t.unit}</p>
      {status === 'loading' && <p>{t.districtsLoading}</p>}
      {status === 'error' && (
        <div role="alert">
          <p>{t.districtsError}</p>
          <button onClick={() => window.location.reload()}>{t.retry}</button>
        </div>
      )}
      {status === 'live' && (
        <>
          <p>{t.districtsNote}</p>
          {/* Bars go sideways so district names are easy to read on a phone */}
          <ResponsiveContainer width="100%" height={districts.length * 34 + 60}>
            <BarChart data={districts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="district" width={110} interval={0} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend verticalAlign="top" />
              <Bar dataKey="yala" name={t.yala} fill="#d97706" />
              <Bar dataKey="maha" name={t.maha} fill="#2f6b2f" />
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </section>
  )
}

export default DistrictChart
