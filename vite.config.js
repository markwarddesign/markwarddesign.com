import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ALL_STUDIES } from './src/data/caseStudies.js'

const SITE_URL = 'https://markward.dev'

const STATIC_ROUTES = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.9' },
  { path: '/work', priority: '0.9' },
  { path: '/apps', priority: '0.8' },
  { path: '/websites', priority: '0.8' },
  { path: '/about', priority: '0.7' },
  { path: '/contact', priority: '0.7' },
]

// Emits sitemap.xml and robots.txt into dist/ on build. Case study URLs come
// straight from caseStudies.js, so adding a study adds it to the sitemap.
function sitemap() {
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      const routes = [
        ...STATIC_ROUTES,
        ...ALL_STUDIES.map((s) => ({ path: `/${s.type}/${s.slug}`, priority: '0.6' })),
      ]
      const urls = routes
        .map(
          (r) =>
            `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`,
        )
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), sitemap()],
  base: '/'
})
