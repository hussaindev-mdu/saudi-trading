// Post-build SEO step for the GitHub Pages static export. All values come from src/data/seo.js.
// - Writes dist/<route>/index.html for every page with its own title, description, robots,
//   canonical, Open Graph / Twitter tags and JSON-LD (so routes return 200, not the 404 fallback).
// - Writes dist/404.html (noindex) as the SPA fallback, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  breadcrumbSchema,
  canonicalFor,
  notFound,
  organizationSchema,
  pages,
  resolveSiteUrl,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  site,
  webPageSchema,
} from '../src/data/seo.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const siteUrl = resolveSiteUrl(process.env.VITE_SITE_URL, process.env.VITE_BASE_PATH || '/')
const today = new Date().toISOString().slice(0, 10)

// index.html carries a placeholder <title> right after the SEO_HEAD comment; both are replaced here.
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const placeholder = /[ \t]*<!-- SEO_HEAD:[\s\S]*?-->\s*<title>[^<]*<\/title>/
if (!placeholder.test(template)) throw new Error('dist/index.html is missing the SEO_HEAD comment + <title> placeholder')

const escapeHtml = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = (schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`

function headTags({ title, description, url, robots }) {
  const image = `${siteUrl}/${site.ogImage}`
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', robots),
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:locale', site.locale),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', site.ogImageSize[0]),
    meta('property', 'og:image:height', site.ogImageSize[1]),
    meta('property', 'og:image:alt', site.ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
  ].map((tag) => `    ${tag}`).join('\n')
}

function render(meta, schemas) {
  const html = template.replace(placeholder, headTags(meta))
  const scripts = schemas.filter(Boolean).map((schema) => `    ${jsonLd(schema)}`).join('\n')
  return html.replace('</head>', `${scripts}\n  </head>`)
}

for (const [path, page] of Object.entries(pages)) {
  const url = canonicalFor(siteUrl, path)
  const html = render(
    { title: page.title, description: page.description, url, robots: ROBOTS_INDEX },
    [organizationSchema(siteUrl), webPageSchema(siteUrl, path), breadcrumbSchema(siteUrl, path)],
  )
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

writeFileSync(join(dist, '404.html'), render(
  { ...notFound, url: canonicalFor(siteUrl, '/'), robots: ROBOTS_NOINDEX },
  [organizationSchema(siteUrl)],
))

const priority = (path) => (path === '/' ? '1.0' : path === '/products' || path === '/contact' ? '0.9' : '0.8')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).map((path) => `  <url>
    <loc>${canonicalFor(siteUrl, path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority(path)}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

console.log(`SEO: ${Object.keys(pages).length} pages + 404.html, sitemap.xml, robots.txt for ${siteUrl}`)
