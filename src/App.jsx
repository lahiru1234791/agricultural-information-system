import { useState } from 'react'
import CropList from './components/CropList'
import HistoryChart from './components/HistoryChart'
import translations from './i18n/translations'

function App() {
  const [language, setLanguage] = useState('en')
  const t = translations[language]

  return (
    <main lang={language}>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <label>
        {t.language}:{' '}
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="si">සිංහල</option>
          <option value="ta">தமிழ்</option>
        </select>
      </label>
      <HistoryChart t={t} />
      <CropList t={t} language={language} />
      <footer>{t.footer}</footer>
    </main>
  )
}

export default App
