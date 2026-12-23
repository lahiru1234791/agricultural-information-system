// Simple line icons drawn with SVG, all in the same style
const shapes = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  crops: 'M12 21V11M12 13C6 13 4 9 4 5c5 0 8 3 8 8zM12 11c0-5 3-8 8-8 0 5-3 8-8 8',
  history: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  districts: 'M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  provinces: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  regions: 'M2 19L9 7l4 7 3-4 6 9H2z',
  categories: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
}

function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={shapes[name]} />
    </svg>
  )
}

export default Icon
