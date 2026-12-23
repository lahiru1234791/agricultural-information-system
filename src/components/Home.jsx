import Icon from './Icon'
import './Home.css'

// The first page: the visitor chooses what to look at
function Home({ t }) {
  const choices = [
    ['crops', 'vegetables', t.crops, t.cropsAbout],
    ['history', 'paddy', t.history, t.historyAbout],
    ['districts', 'field-crops', t.districts, t.districtsAbout],
    ['provinces', 'fruits', t.provinces, t.provincesAbout],
    ['regions', 'leafy', t.regions, t.regionsAbout],
  ]

  return (
    <div className="choices">
      {choices.map(([page, photo, title, about]) => (
        <a className="choice" href={`#${page}`} key={page}>
          <img src={`/images/${photo}.jpg`} alt="" />
          <div className="choice-text">
            <span className="choice-icon"><Icon name={page} size={22} /></span>
            <strong>{title}</strong>
            <span>{about}</span>
          </div>
        </a>
      ))}
    </div>
  )
}

export default Home
