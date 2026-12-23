import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import useCropData from '../data/useCropData'
import CropSelect from './CropSelect'

function ProvinceChart({ t, language }) {
  const [cropId, setCropId] = useState('1') // 1 is paddy
  const { loading, failed, result } = useCropData('/api/provinces', cropId)
  const rows = result?.provinces ?? []

  return (
    <section id="provinces" className="panel">
      <h2>{t.provinces}</h2>
      <CropSelect t={t} language={language} value={cropId} onChange={setCropId} />
      <p>{t.unit}</p>
      {loading && <p>{t.provincesLoading}</p>}
      {!loading && failed && (
        <div role="alert">
          <p>{t.provincesError}</p>
          <button onClick={() => window.location.reload()}>{t.retry}</button>
        </div>
      )}
      {!loading && !failed && rows.length === 0 && <p>{t.noHistory}</p>}
      {!loading && !failed && rows.length > 0 && (
        <>
          {/* Bars go sideways so names are easy to read on a phone */}
          <ResponsiveContainer width="100%" height={rows.length * 40 + 40}>
            <BarChart data={rows} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="province" width={115} interval={0} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" name={t.total} fill="#2f6b2f" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </section>
  )
}

export default ProvinceChart
