import { useState } from 'react'
import CropList from './components/CropList'
import HistoryChart from './components/HistoryChart'
import DistrictChart from './components/DistrictChart'
import ProvinceChart from './components/ProvinceChart'
import Stats from './components/Stats'
import translations from './i18n/translations'
import './App.css'
import './effects.css'

function App() {
  const [language, setLanguage] = useState('en')
  const t = translations[language]

  return (
    <div lang={language}>
      {/* The bar that stays at the top while you scroll */}
      <nav className="top-bar">
        <div className="top-bar-inside">
          <div className="links">
            <a href="#crops">{t.crops}</a>
            <a href="#history">{t.history}</a>
            <a href="#districts">{t.districts}</a>
            <a href="#provinces">{t.provinces}</a>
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

      <header className="hero">
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </header>

      <main>
        <Stats t={t} />
        <CropList t={t} language={language} />
        <HistoryChart t={t} />
        <DistrictChart t={t} />
        <ProvinceChart t={t} />
      </main>

      <footer>{t.footer}</footer>
    </div>
  )
}

export default App
