// Single source of truth for page SEO. Used at runtime (useSeo) and at build time
// (scripts/seo-build.mjs, which writes one HTML file per route plus sitemap/robots).
// Plain data only — no Vite-specific imports — so Node can import it directly.

// Public origin of the live site. Override with VITE_SITE_URL (full URL incl. path)
// if the site moves to a custom domain such as https://hbgiftsales.com.
export const siteOrigin = 'https://hussaindev-mdu.github.io'
export const siteName = 'HB Gift Sales'
export const ogImage = 'og-image.jpg'

export const pages = {
  '/': {
    name: 'Home',
    title: 'Corporate & Promotional Gifts in Saudi Arabia | HB Gift Sales',
    description: 'Wholesale corporate and promotional gifts for Saudi businesses, branded with your logo. Pens, drinkware, bags, gift sets and National Day giveaways across KSA.',
  },
  '/products': {
    name: 'Products',
    title: 'Corporate Gift Products in Saudi Arabia | HB Gift Sales',
    description: 'Branded pens, notebooks, drinkware, tech gifts, bags, apparel, awards and gift sets — wholesale corporate gifts printed with your logo across Saudi Arabia.',
  },
  '/occasions': {
    name: 'Occasions',
    title: 'National Day & Founding Day Gifts in KSA | HB Gift Sales',
    description: 'Branded giveaways for Saudi National Day, Founding Day, Ramadan, Eid and corporate events — wholesale gifts printed with your logo and delivered across KSA.',
  },
  '/branding': {
    name: 'Branding',
    title: 'Logo Printing & Embroidery on Corporate Gifts | HB Gift Sales',
    description: 'Silk screen printing, embroidery, UV printing and laser marking for corporate gifts. Approve a mock-up before production, with delivery across Saudi Arabia.',
  },
  '/catalog': {
    name: 'Catalog',
    title: 'Saudi Arabia Corporate Gifts Catalog 2027 | HB Gift Sales',
    description: 'Browse the Saudi Arabia Gifts Catalog 2027 for corporate and promotional gift ideas, styles and colours, then request wholesale prices for your order.',
  },
  '/contact': {
    name: 'Contact',
    title: 'Request a Corporate Gifts Quote in KSA | HB Gift Sales',
    description: 'Tell us the gifts, quantity and timing you need. Get wholesale prices for branded corporate gifts by form, email or WhatsApp, delivered across Saudi Arabia.',
  },
}

export const notFound = {
  title: 'Page not found | HB Gift Sales',
  description: 'This page could not be found. Browse wholesale corporate and promotional gifts from HB Gift Sales in Saudi Arabia.',
}

// Canonical URL for a route, with the trailing slash GitHub Pages serves folders on.
export function canonicalFor(siteUrl, path) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}/`
}
