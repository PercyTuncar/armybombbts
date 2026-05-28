import type { MetadataRoute } from 'next'
import { SITE_INFO } from '../lib/constants'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.legalName,
    short_name: SITE_INFO.name,
    description: SITE_INFO.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0F',
    theme_color: '#0A0A0F',
    orientation: 'portrait',
    lang: 'es',
    categories: ['shopping', 'lifestyle', 'music'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icon-maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      }
    ]
  }
}
