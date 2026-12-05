import { useEffect, useState } from 'react'
import { config } from '../config'
import { navigation } from '../data/content'
import Icon from './Icon'
import { Link } from '../router'
import { usePathname } from '../usePathname'

const logoSrc = `${import.meta.env.BASE_URL}hb-gift-sales-logo-192.jpg`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const overHero = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const transparent = overHero && !scrolled && !menuOpen

  return (
    <header className={`site-header${overHero ? ' site-header--overlay' : ''}${transparent ? ' is-transparent' : ''}`}>
      <div className="header-inner content-width">
        <Link aria-label="HB Gift Sales home" className="brand-lockup" href="/" onClick={closeMenu}>
          <img alt="Badr Abdullah Habibullah for Trading logo" className="brand-logo" height="48" src={logoSrc} width="48" />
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
            <Link aria-current={pathname === item.href ? 'page' : undefined} href={item.href} key={item.href} onClick={closeMenu}>{item.label}</Link>
          ))}
          <Link className="button button--gold nav-quote" href="/contact" onClick={closeMenu}>Get a quote</Link>
        </nav>
      </div>
    </header>
  )
}
