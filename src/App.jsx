import { useEffect, useState } from 'react'
import CropList from './components/CropList'
import HistoryChart from './components/HistoryChart'
import DistrictChart from './components/DistrictChart'
import ProvinceChart from './components/ProvinceChart'
import Stats from './components/Stats'
import Home from './components/Home'
import RegionChart from './components/RegionChart'
import translations from './i18n/translations'
import './App.css'
import './effects.css'

function App() {
  const [language, setLanguage] = useState('en')
  const t = translations[language]

  // The part of the address after # says which page to show
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const pages = ['crops', 'history', 'districts', 'provinces', 'regions']
  const page = pages.includes(hash.slice(1)) ? hash.slice(1) : 'home'

  return (
    <div lang={language}>
      {/* The bar that stays at the top while you scroll */}
      <nav className="top-bar">
        <div className="top-bar-inside">
          <div className="links">
            <a href="#home">{t.home}</a>
            <a href="#crops">{t.crops}</a>
            <a href="#history">{t.history}</a>
            <a href="#districts">{t.districts}</a>
            <a href="#provinces">{t.provinces}</a>
            <a href="#regions">{t.regions}</a>
          </div>
          <label>
            {t.language}:{' '}
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="en">English</option>
              <option value="si">සිංහල</option>
              <option value="ta">தமிழ்</option>
            </select>
          </label>
        </div>
      </nav>

      {page === 'home' && (
        <header className="hero">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>
      )}

      <main>
        {page === 'home' && (
          <>
            <Stats t={t} />
            <Home t={t} />
          </>
        )}

        {/* Hidden, not removed, so your search is still there when you come back */}
        <div hidden={page !== 'crops'}>
          <CropList t={t} language={language} />
        </div>
        <div hidden={page !== 'history'}>
          <HistoryChart t={t} language={language} />
        </div>
        <div hidden={page !== 'districts'}>
          <DistrictChart t={t} />
        </div>
        <div hidden={page !== 'provinces'}>
          <ProvinceChart t={t} />
        </div>
        <div hidden={page !== 'regions'}>
          <RegionChart t={t} language={language} />
        </div>
      </main>

      <footer>{t.footer}</footer>
    </div>
  )
}

export default App
