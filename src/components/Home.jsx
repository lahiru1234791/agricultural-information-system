import './Home.css'

// The first page: the visitor chooses what to look at
function Home({ t }) {
  const choices = [
    ['crops', '🌱', t.crops, t.cropsAbout],
    ['history', '📊', t.history, t.historyAbout],
    ['districts', '📍', t.districts, t.districtsAbout],
    ['provinces', '🗺️', t.provinces, t.provincesAbout],
    ['regions', '⛰️', t.regions, t.regionsAbout],
  ]

  return (
    <div className="choices">
      {choices.map(([page, icon, title, about]) => (
        <a className="choice" href={`#${page}`} key={page}>
          <span className="choice-icon" aria-hidden="true">{icon}</span>
          <strong>{title}</strong>
          <span>{about}</span>
        </a>
      ))}
    </div>
  )
}

export default Home
