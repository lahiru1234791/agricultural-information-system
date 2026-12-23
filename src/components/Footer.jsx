import Icon from './Icon'
import './Footer.css'

// The bottom of every page
function Footer({ t }) {
  const sections = [
    ['crops', t.crops],
    ['history', t.navHistory],
    ['districts', t.navDistricts],
    ['provinces', t.navProvinces],
    ['regions', t.navRegions],
  ]

  const official = [
    ['doa.gov.lk', 'crops'],
    ['apiweb.doa.gov.lk', 'categories'],
  ]

  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div>
          <p className="footer-brand">
            <img src="/favicon.svg" alt="" width="44" height="44" />
            <span className="shine">{t.brand}</span>
          </p>
          <p>{t.footerNote}</p>
        </div>

        <div>
          <h3>{t.explore}</h3>
          <div className="footer-chips">
            {sections.map(([name, label]) => (
              <a key={name} href={`#${name}`}>
                <Icon name={name} size={16} /> {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3>{t.officialLinks}</h3>
          {official.map(([address, icon]) => (
            <a className="footer-official" key={address} href={`https://${address}`} target="_blank" rel="noreferrer">
              <span className="footer-official-icon"><Icon name={icon} size={18} /></span>
              {address}
              <span className="footer-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
          <p>{t.footer}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 {t.brand}</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ {t.backToTop}</button>
      </div>
    </footer>
  )
}

export default Footer
