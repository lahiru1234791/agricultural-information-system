import { CACHE_HEADERS } from '../cacheHeaders.mjs'

const API_URL =
  'https://data.doa.gov.lk/cropix/api/v1/crop-details/crops?page=0&size=200'

export default async () => {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`API answered ${response.status}`)
    }
    const data = await response.json()

    // Keep only the fields the page needs
    const allCrops = data.payloadDto.map((crop) => ({
      id: crop.id,
      description: crop.description,
      scientificName: crop.scientificName,
      category:
        crop.cropSubCategoryDTO?.cropCategoryDTO?.description ?? 'Other',
      temperature: crop.optimumTemperature,
      rainfall: crop.annualRainfall,
      soilPh: crop.soilPhRange,
      areas: crop.suitableCultivationAreas,
      family: crop.family,
      soil: crop.soilCharacteristics,
      altitude: crop.altitude,
      landPreparation: crop.landPreparation,
      seed: crop.seedOrCuttingRequirement,
      nursery: crop.nurseryManagement,
      plantingTime: crop.plantingTime,
      planting: crop.seedingTransplantingPlanting,
      spacing: crop.spacing,
      harvesting: crop.harvesting,
    }))

    // Some fruits are listed twice under two names, so show each one once
    const sameFruit = {
      // name we keep: [other name we hide, name to show]
      Nelli: ['Amla', 'Nelli / Amla'],
      Laulu: ['Yellow Sapota', 'Laulu / Yellow Sapota'],
      'Sapida (Sapadilla)': ['Sapota', 'Sapida (Sapadilla) / Sapota'],
    }
    const hidden = Object.values(sameFruit).map(([other]) => other)
    const crops = allCrops
      .filter((crop) => !hidden.includes(crop.description))
      .map((crop) =>
        sameFruit[crop.description]
          ? { ...crop, description: sameFruit[crop.description][1] }
          : crop
      )

    return Response.json({ crops }, { headers: CACHE_HEADERS })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Could not load crops' }, { status: 502 })
  }
}

export const config = { path: '/api/crops' }
