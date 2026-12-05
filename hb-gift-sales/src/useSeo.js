import { useEffect } from 'react'
import { canonicalFor, notFound, pages, resolveSiteUrl, ROBOTS_INDEX, ROBOTS_NOINDEX, site } from './data/seo'

const siteUrl = resolveSiteUrl(import.meta.env.VITE_SITE_URL, import.meta.env.BASE_URL)

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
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

// Keeps title, description, canonical and social tags in step with in-app navigation.
// (Crawlers get the same values from the per-route HTML written by scripts/seo-build.mjs.)
export function useSeo(pathname) {
  useEffect(() => {
    const page = pages[pathname]
    const meta = page || notFound
    const url = canonicalFor(siteUrl, page ? pathname : '/')
    const image = `${siteUrl}/${site.ogImage}`

    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('name', 'robots', page ? ROBOTS_INDEX : ROBOTS_NOINDEX)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    setMeta('name', 'twitter:image', image)
    setCanonical(url)
  }, [pathname])
}
