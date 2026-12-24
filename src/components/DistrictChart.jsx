import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import useCropData from '../data/useCropData'
import CropSelect from './CropSelect'
import ErrorCard from './ErrorCard'

function DistrictChart({ t, language }) {
  const [cropId, setCropId] = useState('1') // 1 is paddy
  const { loading, failed, result, retry, tries } = useCropData('/api/districts', cropId)
  const rows = result?.districts ?? []

  return (
    <section id="districts" className="panel">
      <h2>{t.districts}</h2>
      <CropSelect key={tries} t={t} language={language} value={cropId} onChange={setCropId} />
      <p>{t.unit}</p>
      {loading && <p>{t.districtsLoading}</p>}
      {!loading && failed && (
        <ErrorCard t={t} message={t.districtsError} onRetry={retry} />
      )}
      {!loading && !failed && rows.length === 0 && <p>{t.noHistory}</p>}
      {!loading && !failed && rows.length > 0 && (
        <>
          {cropId === '1' && <p>{t.districtsNote}</p>}
          {/* Bars go sideways so names are easy to read on a phone */}
          <ResponsiveContainer width="100%" height={rows.length * 34 + 60}>
            <BarChart data={rows} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="district" width={115} interval={0} tick={{ fontSize: 12 }} />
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
