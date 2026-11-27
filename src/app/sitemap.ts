import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { destinations } from '@/content/destinations'
import { experiences } from '@/content/experiences'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const paths = [
    '',
    '/destinations',
    ...destinations.map((d) => `/destinations/${d.slug}`),
    '/experiences',
    ...experiences.map((e) => `/experiences/${e.slug}`),
    '/stay/anakob',
    '/stay/mango-guesthouse',
    '/about',
    '/plan',
    '/privacy',
  ]
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p.split('/').length === 2 ? 0.8 : 0.6,
  }))
}
