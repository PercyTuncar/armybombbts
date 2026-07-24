import './globals.css'
import React from 'react'
import type { Metadata, Viewport } from 'next'
import { CartProvider } from '../contexts/CartContext'
import JsonLdOrganization from '../components/JsonLdOrganization'
import WhatsAppFloat from '../components/WhatsAppFloat'
import Navbar from '../components/Navbar'
import { Cinzel_Decorative, Sora, Nunito, Space_Mono } from 'next/font/google'
import { SITE_INFO } from '../lib/constants'

const cinzel = Cinzel_Decorative({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-cinzel', display: 'swap' })
const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-sora', display: 'swap' })
const nunito = Nunito({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-nunito', display: 'swap' })
const spacemono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-space', display: 'swap' })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Army Bomb BTS',
  description: 'Compra el Army Bomb BTS Ver.4 oficial desde $205.50 USD en Perú y con gestión internacional para Chile, Colombia y Argentina.',
  applicationName: SITE_INFO.name,
  authors: [{ name: SITE_INFO.legalName, url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'army bomb bts',
    'army bomb ver 4',
    'comprar army bomb',
    'bts light stick',
    'army bomb peru',
    'army bomb chile',
    'army bomb colombia',
    'army bomb argentina',
    'weverse latinoamerica',
    'personal shopper bts',
    'bts merchandise latam',
    'light stick bts oficial',
    'army bomb bts precio',
    'comprar bts latinoamerica'
  ],
  referrer: 'origin-when-cross-origin',
  creator: SITE_INFO.legalName,
  publisher: SITE_INFO.legalName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: SITE_URL,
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
    title: 'Army Bomb BTS',
    description: 'Servicio de Personal Shopper para adquirir el Army Bomb VER.4. Envío a Perú, Chile, Colombia y Argentina desde $205.50 USD en Perú y desde $304.50 USD en los demás países.',
    url: SITE_URL,
    siteName: SITE_INFO.name,
    locale: 'es',
    alternateLocale: ['es-PE', 'es-CL', 'es-CO', 'es-AR'],
    images: [
      {
        url: `${SITE_URL}${SITE_INFO.ogImage}`,
        width: 1200,
        height: 630,
        alt: 'Army Bomb BTS Ver.4 — Compra desde Latinoamérica'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Army Bomb BTS',
    description: 'Servicio Personal Shopper Army Bomb BTS Ver.4 desde $205.50 USD en Perú y desde $304.50 USD para Chile, Colombia y Argentina.',
    images: [`${SITE_URL}${SITE_INFO.productImage}`]
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION || ''
    }
  },
  category: 'shopping',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-icon.png'
  },
  manifest: '/manifest.webmanifest'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cinzel.variable} ${sora.variable} ${nunito.variable} ${spacemono.variable}`}>
      <head>
        {/* Pre-connect to optimize font and image loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Geo meta for international SEO signals */}
        <meta name="geo.region" content="PE-LIM,CL-RM,CO-DC,AR-B" />
        <meta name="geo.placename" content="Lima, Santiago, Bogotá, Buenos Aires" />
        <meta name="ICBM" content="-12.0464, -77.0428" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="3 days" />
        <meta httpEquiv="content-language" content="es" />
      </head>
      <body>
        <CartProvider>
          <JsonLdOrganization />
          <Navbar />
          {children}
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  )
}
