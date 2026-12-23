import { CACHE_HEADERS } from '../cacheHeaders.mjs'

// Paddy cultivation in each district for one year
const YEAR = 2025
const API_URL = `https://data.doa.gov.lk/cropix/api/v1/historical-district-crop-cultivations/district-comparison-cultivation-per-year/cropId/1/year/${YEAR}`

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API answered ${response.status}`)
    }
    const data = await response.json()

    // Round the numbers and put the biggest Yala district first
    const districts = data.payloadDto
      .map((item) => ({
        district: item.district,
        yala: Math.round(item.yalaTotal ?? 0),
        maha: Math.round(item.mahaTotal ?? 0),
      }))
      .sort((a, b) => b.yala - a.yala)

    return Response.json({ year: YEAR, districts }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load districts' }, { status: 502 })
  }
}

export const config = { path: '/api/districts' }
