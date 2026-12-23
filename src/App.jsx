import { useEffect, useState } from 'react'
import CropList from './components/CropList'
import HistoryChart from './components/HistoryChart'
import DistrictChart from './components/DistrictChart'
import ProvinceChart from './components/ProvinceChart'
import Stats from './components/Stats'
import Home from './components/Home'
import RegionChart from './components/RegionChart'
import TopBar from './components/TopBar'
import Footer from './components/Footer'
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
      <TopBar t={t} page={page} language={language} setLanguage={setLanguage} />

      {page === 'home' && (
        <header className="hero">
          <div className="hero-inside">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
            <a className="hero-button" href="#crops">{t.exploreCrops}</a>
            <a className="hero-button secondary" href="#history">{t.viewHistory}</a>
          </div>
        </header>
      )}

      <main>
        {page === 'home' && (
          <>
            <Stats t={t} />
            <h2 className="section-title">{t.explore}</h2>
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
          <DistrictChart t={t} language={language} />
        </div>
        <div hidden={page !== 'provinces'}>
          <ProvinceChart t={t} language={language} />
        </div>
        <div hidden={page !== 'regions'}>
          <RegionChart t={t} language={language} />
        </div>
      </main>

      <Footer t={t} />
    </div>
  )
}

export default App
