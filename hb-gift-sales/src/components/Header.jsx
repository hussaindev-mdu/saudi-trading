import { useState } from 'react'
import { config } from '../config'
import { navigation } from '../data/content'
import Icon from './Icon'
import { Link } from '../router'

const logoSrc = `${import.meta.env.BASE_URL}hb-gift-sales-logo.jpeg`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner content-width">
        <Link aria-label="HB Gift Sales home" className="brand-lockup" href="/" onClick={closeMenu}>
          <img alt="Badr Abdullah Habiballah for Trading logo" className="brand-logo" height="48" src={logoSrc} width="48" />
          <span className="brand-copy">
            <strong>{config.companyName}</strong>
            <small>{config.legalName}</small>
          </span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
          {navigation.map((item) => (
            <Link href={item.href} key={item.href} onClick={closeMenu}>{item.label}</Link>
          ))}
          <a className="button button--gold nav-quote" href="#contact" onClick={closeMenu}>Get a quote</a>
        </nav>
      </div>
    </header>
  )
}
