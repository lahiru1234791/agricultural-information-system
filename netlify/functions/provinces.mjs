import { CACHE_HEADERS } from '../cacheHeaders.mjs'

// Total paddy cultivation in each province
const API_URL =
  'https://data.doa.gov.lk/cropix/api/v1/historical-district-crop-cultivations/province-crop-summary/'

export default async (request, context) => {
  // /api/provinces means paddy (1); /api/provinces/3 means crop number 3
  const cropId = context?.params?.id ?? '1'
  if (!/^\d+$/.test(cropId)) {
    return Response.json({ error: 'Unknown crop' }, { status: 400 })
  }

  try {
    const response = await fetch(API_URL + cropId, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API answered ${response.status}`)
    }
    const data = await response.json()

    // Tidy the names (one has a space in front) and put the biggest first
    const provinces = (data.payloadDto ?? [])
      .map((item) => ({
        province: item.province.trim(),
        year: item.year,
        total: Math.round(item.total ?? 0),
      }))
      .sort((a, b) => b.total - a.total)

    return Response.json({ provinces }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load provinces' }, { status: 502 })
  }
}

export const config = { path: ['/api/provinces', '/api/provinces/:id'] }
