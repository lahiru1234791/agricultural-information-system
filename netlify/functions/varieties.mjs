import { CACHE_HEADERS } from '../cacheHeaders.mjs'

// The varieties of every crop, for example the paddy variety "Bg 360"
const API_URL =
  'https://data.doa.gov.lk/cropix/api/v1/crop-details/crop-varieties/all-crop-varieties'

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API answered ${response.status}`)
    }
    const data = await response.json()

    // Group the list by crop: { paddy: [ {name, note}, ... ], ... }
    const varieties = {}
    for (const item of data.payloadDto) {
      const crop = item.cropName?.trim().toLowerCase()
      if (!crop || !item.cropVariety) continue
      varieties[crop] ??= []
      varieties[crop].push({ name: item.cropVariety, note: item.description })
    }

    return Response.json({ varieties }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load varieties' }, { status: 502 })
  }
}

export const config = { path: '/api/varieties' }
