// Post-build SEO step for the GitHub Pages static export.
// - Writes dist/<route>/index.html for every page, each with its own title, description,
//   canonical, social tags and breadcrumb structured data (so routes return 200, not 404).
// - Writes dist/404.html (noindex) as the SPA fallback, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalFor, notFound, ogImage, pages, siteName, siteOrigin } from '../src/data/seo.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const basePath = process.env.VITE_BASE_PATH || '/'
const siteUrl = (process.env.VITE_SITE_URL || `${siteOrigin}${basePath}`).replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('__SITE_URL__')) throw new Error('index.html is missing __SITE_URL__ placeholders')

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setTag(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`SEO tag not found: ${pattern}`)
  return html.replace(pattern, (_, start, end) => `${start}${escapeHtml(value)}${end}`)
}

function render({ title, description, url, robots, breadcrumb }) {
  let html = template.replaceAll('__SITE_URL__', siteUrl)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = setTag(html, /(<meta name="description" content=")[^"]*(")/, description)
  html = setTag(html, /(<meta name="robots" content=")[^"]*(")/, robots)
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title)
  html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, description)
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url)
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, title)
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, description)
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  if (breadcrumb) {
    const json = JSON.stringify(breadcrumb).replace(/</g, '\\u003c')
    html = html.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
  }
  return html
}

for (const [path, page] of Object.entries(pages)) {
  const url = canonicalFor(siteUrl, path)
  const breadcrumb = path === '/' ? null : {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalFor(siteUrl, '/') },
      { '@type': 'ListItem', position: 2, name: page.name, item: url },
    ],
  }
  const html = render({ title: page.title, description: page.description, url, robots: 'index, follow, max-image-preview:large', breadcrumb })
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

writeFileSync(join(dist, '404.html'), render({ ...notFound, url: canonicalFor(siteUrl, '/'), robots: 'noindex, follow' }))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).map((path) => `  <url>
    <loc>${canonicalFor(siteUrl, path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path === '/products' || path === '/contact' ? '0.9' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

console.log(`SEO: ${Object.keys(pages).length} pages + 404.html, sitemap.xml, robots.txt for ${siteUrl} (${siteName}, og:image ${ogImage})`)
