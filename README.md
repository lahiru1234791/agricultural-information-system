# Agricultural Information System

A web app that shows crop information from the Department of Agriculture, Sri Lanka.

**Live site:** https://lahiru-agri-system.netlify.app

**Data source: Department of Agriculture, Sri Lanka**

## What it does

- Lists the crops with their scientific names and categories
- Searches crops by name and filters them by category
- Shows a chart of paddy cultivation in the Yala and Maha seasons
- Works in English, Sinhala and Tamil
- Shows a loading message, and a clear message if the data cannot be loaded
- Works on computers and phones

## API endpoints used

Base address: `https://data.doa.gov.lk/cropix`

| Endpoint | Used for |
|---|---|
| `/api/v1/crop-details/crops?page=0&size=200` | Crop list |
| `/api/v1/crop-details/crop-categories` | Category filter |
| `/api/v1/historical/crop-cultivations/cropId/1` | Paddy history chart |

These public endpoints need no API key.

## How it works

The browser does not call the Department's API directly. It calls my Netlify Functions, and they call the API.

**Caching:** the functions send cache headers, so Netlify can reuse an answer for one hour. This avoids repeated requests to the API.

## How to run it

You need [Node.js](https://nodejs.org) and Git.

```
git clone https://github.com/lahiru1234791/agricultural-information-system.git
cd agricultural-information-system
npm install
npm run dev
```

Then open http://localhost:5173

## Main files

| File or folder | What it does |
|---|---|
| `netlify/functions/` | Gets data from the API |
| `netlify/cacheHeaders.mjs` | Cache settings |
| `src/App.jsx` | The page and the language choice |
| `src/components/` | Crop cards and history chart |
| `src/i18n/` | English, Sinhala and Tamil text |
| `src/data/` | Data loading and sample data |
| `public/images/` | Category photos |

## Built with

React, Vite, Recharts, Netlify Functions and Netlify.

## Notes and limitations

- The API gives crop names in English only. The Sinhala and Tamil text was translated with AI help and is not officially verified. Some crop names stay in English.
- The API does not state the unit for the cultivation figures.
- If the crop list cannot be loaded, the app shows a few crops that are clearly labelled as sample data.
- Photos are from [Pexels](https://www.pexels.com) and show the category, not the exact crop.
