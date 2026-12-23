import { CACHE_HEADERS } from '../cacheHeaders.mjs'

const API_URL = 'https://data.doa.gov.lk/cropix/api/v1/crop-details/crops?page=0&size=200'

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API returned ${response.status}`)
    }
    const result = await response.json()

    // Keep only the fields our site shows
    const crops = result.payloadDto.map((crop) => ({
      id: crop.id,
      description: crop.description,
      scientificName: crop.scientificName,
      category: crop.cropSubCategoryDTO?.cropCategoryDTO?.description ?? 'Other',
    }))

    return Response.json({ crops }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load crops' }, { status: 502 })
  }
}

export const config = { path: '/api/crops' }