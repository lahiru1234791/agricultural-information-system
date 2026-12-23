import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import loadJson from '../data/loadJson'

function ProvinceChart({ t }) {
  const [provinces, setProvinces] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    loadJson('/api/provinces')
      .then((result) => {
        setProvinces(result.provinces)
        setStatus('live')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <section id="provinces" className="panel">
      <h2>{t.provinces}</h2>
      <p>{t.unit}</p>
      {status === 'loading' && <p>{t.provincesLoading}</p>}
      {status === 'error' && (
        <div role="alert">
          <p>{t.provincesError}</p>
          <button onClick={() => window.location.reload()}>{t.retry}</button>
        </div>
      )}
      {status === 'live' && (
        <ResponsiveContainer width="100%" height={provinces.length * 40 + 40}>
          <BarChart data={provinces} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="province" width={115} interval={0} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="total" name={t.total} fill="#2f6b2f" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}

export default ProvinceChart
