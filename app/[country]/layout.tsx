import React from 'react'
import type { Metadata } from 'next'
import { COUNTRY_CONFIG, COUNTRIES, SITE_INFO } from '../../lib/constants'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

// Static generation for all countries
export async function generateStaticParams() {
  return COUNTRIES.map((country) => ({ country }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ country: string }>
}): Promise<Metadata> {
  const { country } = await params
  const config = COUNTRY_CONFIG[country] || COUNTRY_CONFIG.peru
  const url = `${SITE_URL}/${country}`

  const title = `Army Bomb BTS ${config.country} | Precio ${config.basePrice} USD`
  const description = `Compra el Army Bomb BTS Ver.4 oficial desde ${config.country}. Servicio Personal Shopper desde ${config.basePrice} USD con envío DHL incluido a ${config.cities.slice(0, 3).join(', ')} y todo ${config.country}. Preventa activa, entrega Jun. 2026.`

  return {
    title,
    description,
    keywords: config.keywords,
    authors: [{ name: SITE_INFO.legalName, url: SITE_URL }],
    creator: SITE_INFO.legalName,
    publisher: SITE_INFO.legalName,
    alternates: {
      canonical: url,
      languages: {
        'es-PE': `${SITE_URL}/peru`,
        'es-CL': `${SITE_URL}/chile`,
        'es-CO': `${SITE_URL}/colombia`,
        'es-AR': `${SITE_URL}/argentina`,
        'es': SITE_URL,
        'x-default': SITE_URL
      }
    },
    openGraph: {
      type: 'website',
      title: `Army Bomb BTS Ver.4 — Envío Oficial a ${config.country}`,
      description: `Servicio Personal Shopper para ${config.country}. Compra el Army Bomb BTS desde ${config.basePrice} USD con gestión completa en Weverse y envío internacional DHL.`,
      url,
      siteName: SITE_INFO.name,
      locale: config.locale,
      alternateLocale: ['es-PE', 'es-CL', 'es-CO', 'es-AR'].filter((l) => l !== config.locale),
      images: [
        {
          url: `${SITE_URL}${SITE_INFO.ogImage}`,
          width: 1200,
          height: 630,
          alt: `Army Bomb BTS Ver.4 — Envío a ${config.country}`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `Army Bomb BTS Ver.4 — ${config.country}`,
      description: `Compra segura desde ${config.basePrice} USD con envío internacional a ${config.country}`,
      images: [`${SITE_URL}${SITE_INFO.ogImage}`]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1
      }
    },
    other: {
      'geo.region': config.geoRegion,
      'geo.placename': config.city,
      'geo.country': config.countryCode,
      'content-language': config.locale
    }
  }
}

export default function CountryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
