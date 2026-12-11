// Structured data, address-dependent tags, robots.txt and sitemap.xml.
// The web address comes from VITE_SITE_URL. Without it, nothing that needs an address is written.
import { profile } from './src/data/portfolioData.js'

export default function seo(siteUrl) {
  const base = (siteUrl ?? '').trim().replace(/\/+$/, '')
  const at = (path) => `${base}${path}`

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    address: { '@type': 'PostalAddress', addressLocality: 'Davao City', addressCountry: 'PH' },
    sameAs: [profile.github],
    knowsAbout: ['React', 'Angular', 'Vue.js', 'Python', 'FastAPI', 'Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Docker', 'Playwright'],
    ...(base && { url: at('/'), image: at(profile.photo) }),
  }

  const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' })

  return {
    name: 'portfolio-seo',

    transformIndexHtml() {
      const tags = [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(person), injectTo: 'head' }]
      if (base)
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: at('/') }, injectTo: 'head' },
          meta('property', 'og:url', at('/')),
          meta('property', 'og:image', at('/img/og.jpg')),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('property', 'og:image:alt', `${profile.name}, ${profile.role}`),
          meta('name', 'twitter:image', at('/img/og.jpg')),
        )
      return tags
    },

    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(base ? ['', `Sitemap: ${at('/sitemap.xml')}`] : []), ''].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!base) {
        this.warn('VITE_SITE_URL is not set: no canonical link, preview image address or sitemap.xml.')
        return
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${at('/')}</loc></url>
</urlset>
`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}
