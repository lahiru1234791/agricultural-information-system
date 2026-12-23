import { CACHE_HEADERS } from '../cacheHeaders.mjs'

const API_URL = 'https://data.doa.gov.lk/cropix/api/v1/crop-details/crop-categories'

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API returned ${response.status}`)
    }
    const result = await response.json()
    return Response.json({ categories: result.payloadDto }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load categories' }, { status: 502 })
  }
}

export const config = { path: '/api/categories' }