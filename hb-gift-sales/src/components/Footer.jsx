import { config } from '../config'
import { navigation } from '../data/content'
import { Link } from '../router'

const logoSrc = `${import.meta.env.BASE_URL}hb-gift-sales-logo-192.jpg`

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main content-width">
        <div className="footer-brand">
          <Link aria-label="HB Gift Sales home" className="brand-lockup" href="/">
            <img alt="Badr Abdullah Habibullah for Trading logo" className="brand-logo" height="48" src={logoSrc} width="48" />
            <span className="brand-copy"><strong>{config.companyName}</strong><small>{config.legalName}</small></span>
          </Link>
          <p>Thoughtful corporate gifting, proudly delivered across Saudi Arabia.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">EXPLORE</span>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          </nav>
        </div>
        <div className="footer-contact">
          <span className="footer-label">GET IN TOUCH</span>
          <a href={`mailto:${config.email}`}>{config.email}</a>
          {config.altEmail && <a href={`mailto:${config.altEmail}`}>{config.altEmail}</a>}
          <span>All regions of Saudi Arabia</span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="content-width footer-bottom-inner">
          <span>© {currentYear} {config.companyName}. All rights reserved.</span>
          <span>{config.legalName}</span>
        </div>
      </div>
    </footer>
  )
}
