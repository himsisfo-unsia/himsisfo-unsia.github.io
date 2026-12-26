import type { APIRoute } from 'astro'

const publicSite = (import.meta.env.PUBLIC_SITE_URL || 'https://himsisfo-unsia.github.io/').replace(/\/?$/, '/')

const paths = [
  '',
  'akademik/',
  'akademik/faq/',
  'aspirasi/',
  'panduan-desain/',
  'pedoman/',
  'rekrutmen/',
  'tentang/',
]

export const GET: APIRoute = () => {
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, publicSite).href}</loc></url>`)
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
