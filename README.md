# Agricultural Information System

A web app that shows crop and paddy information for Sri Lanka, using the Department of Agriculture's API.

**Live site:** https://lahiru-agri-system.netlify.app

**Data source: Department of Agriculture, Sri Lanka**

This is a student project for the Software Architecture and Design module (CA II). It is not an official Department website.

## What it does

- **Crops:** cards with scientific names, categories, growing details (soil, spacing, planting, harvesting and more) and varieties. Search, filter and sort.
- **Cultivation history:** a chart of the Yala and Maha seasons for any crop that has records.
- **District and province comparison (2025):** charts for any crop that has records.
- **Up country and low country (2025):** where 12 vegetables are grown.
- English, Sinhala and Tamil.
- Loading messages, friendly error messages and a "Try again" button.
- Works on computers and phones.

## How it works

```
Browser (React)  ->  Netlify Functions  ->  Department of Agriculture API
```

The browser never calls the Department's API directly. My Netlify Functions call it, keep only the fields the page needs, and send back a smaller answer.

**Caching:** the functions send cache headers, so Netlify can reuse an answer for one hour. The browser also asks for each address only once per visit.

**Errors:** every section shows the same error card. "Try again" reloads the data without reloading the page. If the crop list fails, a few clearly labelled sample crops are shown.

## API endpoints used

Base address: `https://data.doa.gov.lk/cropix/api/v1`. No API key is needed.

| Endpoint | Used for |
|---|---|
| `/crop-details/crops?page=0&size=200` | Crop list and growing details |
| `/crop-details/crop-categories` | Category filter |
| `/crop-details/crop-varieties/all-crop-varieties` | Varieties |
| `/historical/crop-cultivations/cropId/{id}` | Cultivation history |
| `/historical-district-crop-cultivations/district-comparison-cultivation-per-year/cropId/{id}/year/2025` | District comparison |
| `/historical-district-crop-cultivations/province-crop-summary/{id}` | Province comparison |
| `/historical-district-crop-cultivations/up-country-low-country-crop-summary/year/2025` | Up country and low country |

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
| `src/App.jsx` | The page, the language and which section is shown |
| `src/components/` | Menu, home page, crop cards, charts and footer |
| `src/i18n/` | English, Sinhala and Tamil text |
| `src/data/` | Data loading, photo list and sample data |
| `public/images/` | Photos |

## Built with

React, Vite, Recharts, Netlify Functions and Netlify.

## Notes and limitations

- The API gives crop names and details in English. The Sinhala and Tamil text was translated with AI help and is not officially verified.
- The API does not state the unit for cultivation figures. Hectares is my assumption.
- Three fruits were listed twice under different names, so each pair is shown once: Nelli / Amla, Laulu / Yellow Sapota, and Sapida (Sapadilla) / Sapota. The last two pairs are my own judgement.
- The 2025 figures look unusual compared with earlier years. They are shown as the API sends them.
- Some crops have no growing details or cultivation records.
- Category photos are from [Pexels](https://www.pexels.com). Individual crop photos were collected from the web and belong to their owners. They are not from the Department.
