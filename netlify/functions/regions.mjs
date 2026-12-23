import { CACHE_HEADERS } from '../cacheHeaders.mjs'

// Vegetable cultivation in the up country and the low country
const YEAR = 2025
const API_URL = `https://data.doa.gov.lk/cropix/api/v1/historical-district-crop-cultivations/up-country-low-country-crop-summary/year/${YEAR}`

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API answered ${response.status}`)
    }
    const data = await response.json()

    // One row for each crop and season, with both regions side by side
    const rows = {}
    for (const item of data.payloadDto) {
      const key = `${item.cropName}|${item.season}`
      rows[key] ??= { crop: item.cropName, season: item.season, upcountry: 0, lowcountry: 0 }
      rows[key][item.region.toLowerCase()] = Math.round(item.total ?? 0)
    }

    return Response.json({ year: YEAR, rows: Object.values(rows) }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load regions' }, { status: 502 })
  }
}

export const config = { path: '/api/regions' }
