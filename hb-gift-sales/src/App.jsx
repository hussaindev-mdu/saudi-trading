import { useEffect } from 'react'
import Branding from './components/Branding'
import Catalog from './components/Catalog'
import Categories from './components/Categories'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import GiftIdeas from './components/GiftIdeas'
import Header from './components/Header'
import Hero from './components/Hero'
import Occasions from './components/Occasions'
import Strip from './components/Strip'
import WhatsAppButton from './components/WhatsAppButton'
import { Link } from './router'
import { usePathname } from './usePathname'
import { useSeo } from './useSeo'

function useReveal(pathname) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    document.documentElement.classList.add('js-enabled')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return () => document.documentElement.classList.remove('js-enabled')
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('js-enabled')
    }
  }, [pathname])
}

function App() {
  const pathname = usePathname()

  useReveal(pathname)
  useSeo(pathname)

  const page = {
    '/': <><Hero /><Strip /><GiftIdeas /><Categories /><Occasions /><Branding /><Catalog /><Faq /><Contact /></>,
    '/products': <><Categories isPage /><GiftIdeas /></>,
    '/occasions': <Occasions isPage />,
    '/branding': <Branding isPage />,
    '/catalog': <Catalog isPage />,
    '/contact': <><Contact isPage /><Faq /></>,
  }[pathname]

  return (
    <>
      <Header />
      <main>{page || <section className="section"><div className="content-width"><h1>Page not found</h1><Link className="button button--green" href="/">Return home</Link></div></section>}</main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
