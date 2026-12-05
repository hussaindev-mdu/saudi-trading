import { useEffect } from 'react'
import { canonicalFor, notFound, ogImage, pages, siteOrigin } from './data/seo'

const siteUrl = (import.meta.env.VITE_SITE_URL || `${siteOrigin}${import.meta.env.BASE_URL}`).replace(/\/$/, '')

function setMeta(selector, attribute, key, content) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

// Keeps title, description, canonical and social tags in step with client-side navigation.
export function useSeo(pathname) {
  useEffect(() => {
    const page = pages[pathname]
    const meta = page || notFound
    const url = canonicalFor(siteUrl, page ? pathname : '/')

    document.title = meta.title
    setMeta('meta[name="description"]', 'name', 'description', meta.description)
    setMeta('meta[name="robots"]', 'name', 'robots', page ? 'index, follow, max-image-preview:large' : 'noindex, follow')
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${siteUrl}/${ogImage}`)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${siteUrl}/${ogImage}`)
    setCanonical(url)
  }, [pathname])
}
