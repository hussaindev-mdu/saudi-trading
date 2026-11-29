import { config } from '../config'
import HeroArt from './HeroArt'
import Icon from './Icon'
import { Link } from '../router'

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-inner content-width">
        <div className="hero-copy">
          <span className="hero-eyebrow" dir="rtl" lang="ar">هدايا الشركات بالجملة</span>
          <h1 id="hero-title">Wholesale gifts for Saudi businesses, branded with your logo.</h1>
          <p className="hero-lead">Your partner for corporate gifts, promotional items and National Day or Founding Day giveaways in bulk, delivered across the Kingdom.</p>
          <div className="hero-actions">
            <Link className="button button--gold" href="/contact">Request wholesale prices <Icon name="arrow" size={18} /></Link>
            <a className="button button--outline-light" href={config.catalogUrl} rel="noreferrer" target="_blank">View 2027 catalog</a>
          </div>
          <a className="hero-email" href={`mailto:${config.email}`}><Icon name="mail" size={17} /> Email us: <strong>{config.email}</strong></a>
        </div>
        <div className="hero-visual"><HeroArt /></div>
      </div>
      <div aria-hidden="true" className="hero-bottom-pattern" />
    </section>
  )
}
