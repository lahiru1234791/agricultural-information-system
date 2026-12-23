import { CACHE_HEADERS } from '../cacheHeaders.mjs'

const API_URL = 'https://data.doa.gov.lk/cropix/api/v1/historical/crop-cultivations/cropId/1'

const YALA = ['april', 'may', 'june', 'july', 'august', 'september']
const MAHA = ['october', 'november', 'december', 'january', 'february', 'march']

const total = (record, months) =>
  Math.round(months.reduce((sum, month) => sum + (record[month] ?? 0), 0))

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API returned ${response.status}`)
    }
    const result = await response.json()

    const seasons = result.payloadDto.map((record) => ({
      season: record.seasonName,
      yala: total(record, YALA),
      maha: total(record, MAHA),
    }))

    return Response.json({ seasons }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load paddy history' }, { status: 502 })
  }
}

export const config = { path: '/api/history' }