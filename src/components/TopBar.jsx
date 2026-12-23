import './TopBar.css'

// Logo and name, the menu, and the language choice
function TopBar({ t, page, language, setLanguage }) {
  const links = [
    ['home', '🏠', t.home],
    ['crops', '🌱', t.crops],
    ['history', '📊', t.navHistory],
    ['districts', '📍', t.navDistricts],
    ['provinces', '🗺️', t.navProvinces],
    ['regions', '⛰️', t.navRegions],
  ]

  return (
    <nav className="top-bar">
      <div className="top-bar-inside">
        <a className="brand" href="#home">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <span>{t.brand}</span>
        </a>

        <label className="language">
          <span aria-hidden="true">🌐</span>
          <select aria-label={t.language} value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="si">සිංහල</option>
            <option value="ta">தமிழ்</option>
          </select>
        </label>

        <div className="links">
          {links.map(([name, icon, label]) => (
            <a key={name} href={`#${name}`} aria-current={page === name ? 'page' : undefined}>
              <span aria-hidden="true">{icon}</span> {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default TopBar
