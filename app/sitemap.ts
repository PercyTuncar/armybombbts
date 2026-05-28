import type { MetadataRoute } from 'next'
import { COUNTRIES } from '../lib/constants'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  // Build hreflang alternates for each country page
  const buildCountryAlternates = () => ({
    languages: {
      'es-PE': `${SITE_URL}/peru`,
      'es-CL': `${SITE_URL}/chile`,
      'es-CO': `${SITE_URL}/colombia`,
      'es-AR': `${SITE_URL}/argentina`,
      'es': SITE_URL,
      'x-default': SITE_URL
    }
  })

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: buildCountryAlternates()
    },
    ...COUNTRIES.map((country) => ({
      url: `${SITE_URL}/${country}`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 0.9,
      alternates: buildCountryAlternates()
    }))
  ]
}
