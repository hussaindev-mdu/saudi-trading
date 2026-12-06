// ─────────────────────────────────────────────────────────────────────────────
// SEO — single source of truth.
//
// Everything search engines and social apps read lives here:
//   • site identity (company details come from config.js — never duplicated)
//   • keyword map, titles and descriptions for every page
//   • structured data builders (Organization, WebSite, WebPage, BreadcrumbList, FAQPage)
//
// Used by:
//   • scripts/seo-build.mjs  – writes one HTML file per route, 404.html, sitemap.xml, robots.txt
//   • src/useSeo.js          – keeps title/description/canonical in sync on in-app navigation
//   • src/components/Faq.jsx – FAQPage markup generated from the visible FAQ text
//
// Plain JS only (no Vite-only imports) so Node can import it at build time.
// ─────────────────────────────────────────────────────────────────────────────
import { config } from '../config.js'

// Public origin of the live site. The build adds the GitHub Pages base path (/saudi-trading/).
// To move to a custom domain (e.g. https://hbgiftsales.com) set VITE_SITE_URL — every canonical,
// sitemap entry and social URL follows. Only do this once DNS points at the site.
export const siteOrigin = 'https://hussaindev-mdu.github.io'

export const site = {
  name: 'HB Gift Sales',
  legalName: config.companyName,
  description: 'Supplier of corporate gifts, promotional products and customized merchandise with custom logo branding for businesses across Saudi Arabia.',
  logo: 'hb-gift-sales-logo.jpeg',
  ogImage: 'og-image.jpg',
  ogImageSize: [1200, 630],
  ogImageAlt: 'Branded corporate gifts — mug, notebook, pen and gift boxes — from HB Gift Sales, Saudi Arabia',
  locale: 'en_SA',
  language: 'en',
  areaServed: { country: 'Saudi Arabia', code: 'SA' },
}

// Keyword map: one primary target per page so pages don't compete with each other.
// `keywords` is documentation for content work — it is not output as a meta tag (Google ignores those).
export const pages = {
  '/': {
    name: 'Home',
    keywords: { primary: 'Corporate Gifts Supplier in Saudi Arabia', secondary: ['Corporate Gifts in Saudi Arabia', 'Bulk Corporate Gifts Saudi Arabia'] },
    title: 'Corporate Gifts Supplier in Saudi Arabia | HB Gift Sales',
    description: 'Corporate gifts supplier in Saudi Arabia for bulk business orders: pens, notebooks, drinkware, tech gifts, bags and gift sets with custom logo branding.',
  },
  '/products': {
    name: 'Products',
    keywords: { primary: 'Promotional Products Supplier Saudi Arabia', secondary: ['Branded Promotional Products Saudi Arabia', 'Branded Merchandise Saudi Arabia'] },
    title: 'Promotional Products Supplier in Saudi Arabia | HB Gift Sales',
    description: 'Branded promotional products for Saudi businesses: pens, notebooks, drinkware, tech gifts, bags, apparel, awards and gift sets with your company logo.',
  },
  '/occasions': {
    name: 'Occasions',
    keywords: { primary: 'National Day & Founding Day corporate gifts', secondary: ['Ramadan corporate gifts', 'Corporate event giveaways Saudi Arabia'] },
    title: 'National Day & Founding Day Gifts in KSA | HB Gift Sales',
    description: 'Branded giveaways for Saudi National Day, Founding Day, Ramadan, Eid and corporate events — wholesale gifts printed with your logo and delivered across KSA.',
  },
  '/branding': {
    name: 'Branding',
    keywords: { primary: 'Customized Corporate Gifts Saudi Arabia', secondary: ['Embroidery and Printing Saudi Arabia', 'Screen Printing Saudi Arabia', 'Laser Engraving Saudi Arabia', 'Custom Logo Promotional Products', 'Personalized Business Gifts'] },
    title: 'Customized Corporate Gifts, Embroidery & Printing | HB Gift Sales',
    description: 'Customized corporate gifts with your logo in Saudi Arabia: embroidery, screen, UV and digital printing, laser engraving. Mock-up before production.',
  },
  '/catalog': {
    name: 'Catalog',
    keywords: { primary: 'Corporate gifts catalog Saudi Arabia', secondary: [] },
    title: 'Saudi Arabia Corporate Gifts Catalog 2027 | HB Gift Sales',
    description: 'Browse the Saudi Arabia Gifts Catalog 2027 for corporate and promotional gift ideas, styles and colours, then request wholesale prices for your order.',
  },
  '/contact': {
    name: 'Contact',
    type: 'ContactPage',
    keywords: { primary: 'Request a quote: corporate gifts Saudi Arabia', secondary: ['Bulk Corporate Gifts Saudi Arabia'] },
    title: 'Request a Corporate Gifts Quote in KSA | HB Gift Sales',
    description: 'Request a quote for bulk corporate gifts in Saudi Arabia. Share the items, quantity, delivery city and date by form, email or WhatsApp.',
  },
}

export const notFound = {
  title: 'Page not found | HB Gift Sales',
  description: 'This page could not be found. Browse wholesale corporate and promotional gifts from HB Gift Sales in Saudi Arabia.',
}

export const ROBOTS_INDEX = 'index, follow, max-image-preview:large'
export const ROBOTS_NOINDEX = 'noindex, follow'

// ── URLs ────────────────────────────────────────────────────────────────────

// Full site URL without trailing slash, e.g. https://hussaindev-mdu.github.io/saudi-trading
export function resolveSiteUrl(override, basePath = '/') {
  return (override || `${siteOrigin}${basePath}`).replace(/\/$/, '')
}

// Canonical URL for a route, with the trailing slash GitHub Pages serves folders on.
export function canonicalFor(siteUrl, path) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}/`
}

// ── Structured data (schema.org JSON-LD) ────────────────────────────────────

// Organization + WebSite, on every page. Only verified business details from config.js.
export function organizationSchema(siteUrl) {
  const telephone = config.phone.replace(/\s/g, '')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: config.companyName,
        legalName: config.companyName,
        alternateName: site.name,
        description: site.description,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/${site.logo}`,
        image: `${siteUrl}/${site.ogImage}`,
        email: config.email,
        telephone,
        taxID: config.vatNumber,
        identifier: config.commercialRegistration,
        areaServed: { '@type': 'Country', name: site.areaServed.country },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone,
          email: config.email,
          areaServed: site.areaServed.code,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: site.name,
        url: `${siteUrl}/`,
        inLanguage: site.language,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  }
}

// Breadcrumb for inner pages (Home › Page). Home has none.
export function breadcrumbSchema(siteUrl, path) {
  if (path === '/') return null
  const url = canonicalFor(siteUrl, path)
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalFor(siteUrl, '/') },
      { '@type': 'ListItem', position: 2, name: pages[path].name, item: url },
    ],
    '@id': `${url}#breadcrumb`,
  }
}

export function webPageSchema(siteUrl, path) {
  const page = pages[path]
  const url = canonicalFor(siteUrl, path)
  return {
    '@context': 'https://schema.org',
    '@type': page.type ? ['WebPage', page.type] : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: site.language,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}/${site.ogImage}` },
    ...(path === '/' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  }
}

// FAQPage built from the exact visible questions/answers, so markup always matches the page.
// (Google retired FAQ rich results in May 2026; the markup remains valid schema.org.)
export function faqPageSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}
