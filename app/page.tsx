import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { COUNTRY_CONFIG, SITE_INFO } from '../lib/constants'
import ReviewsSection from '../components/ReviewsSection'
import Footer from '../components/Footer'
import JsonLdHome from '../components/JsonLdHome'
import reviews from '../data/reviews'
import CountrySelector from '../components/CountrySelector'
import { Sparkles, ShieldCheck, Truck, Star } from 'lucide-react'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export const metadata: Metadata = {
  title: 'Army Bomb BTS',
  description: 'Compra el Army Bomb BTS Ver.4 con envío a Perú, Chile, Colombia y Argentina. Precio base desde $205.50 USD y gestión internacional vía DHL. Preventa oficial 2026.',
  keywords: [
    'army bomb bts',
    'army bomb ver 4',
    'comprar army bomb',
    'army bomb bts precio',
    'bts light stick',
    'army bomb latinoamerica',
    'army bomb peru',
    'army bomb chile',
    'army bomb colombia',
    'army bomb argentina',
    'weverse comprar latam',
    'personal shopper bts',
    'bts merchandise oficial'
  ],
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
    description: 'Servicio Personal Shopper para adquirir el Army Bomb VER.4 oficial. Envío a Perú, Chile, Colombia y Argentina desde $205.50 USD en Perú y desde $304.50 USD en los demás países.',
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
  }
}

export default function Home() {
  const reviewCount = reviews.home.length
  const averageRating = (reviews.home.reduce((sum, item) => sum + item.rating, 0) / Math.max(reviewCount, 1)).toFixed(1)

  return (
    <main className="min-h-screen">
      <JsonLdHome reviews={reviews.home} />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/army-bomb-ver4.jpg')" }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[color:var(--bg-primary)]" />
          </div>
        </div>

        <div className="particles" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${(i * 7) % 100}%`,
                top: `${(i * 13) % 100}%`,
                animationDelay: `${(i % 6) * 0.8}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-3xl">
            {/* H1 — keyword principal optimizado */}
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              <span className="bg-gradient-to-r from-[color:var(--accent-gold)] via-[color:var(--accent-pink)] to-[color:var(--accent-purple)] bg-clip-text text-transparent">
                Army Bomb BTS
              </span>
            </h1>

            {/* Subtitle reforzando keyword + propuesta */}
            <p className="mt-4 text-2xl sm:text-3xl font-bold text-[color:var(--text-primary)]" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
              Light Stick Oficial Ver.4 — Envío a Latinoamérica
            </p>

<p className="mt-6 text-lg sm:text-xl text-[color:var(--text-secondary)]">
               Servicio profesional de Personal Shopper para adquirir tu <strong className="text-[color:var(--accent-gold)]">Army Bomb BTS</strong> oficial en Weverse.
               Compra segura desde Perú, Chile, Colombia y Argentina con precio base desde <strong>$205.50 USD</strong>.
             </p>

            {/* Trust indicators */}
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[color:var(--accent-gold)]/10 border border-[color:var(--accent-gold)]/20 text-[color:var(--accent-gold)] text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{averageRating}/5 · {reviewCount} reseñas</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[color:var(--success)]/10 border border-[color:var(--success)]/20 text-[color:var(--success)] text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Compra verificada</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[color:var(--accent-purple)]/10 border border-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)] text-sm">
                <Truck className="w-4 h-4" />
                <span>Envío DHL Express</span>
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)] text-sm font-medium pulse-badge">
              <Sparkles className="w-4 h-4" />
              <span>Preventa activa — Envío Jun. 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Country Selector Section — H2 */}
      <section id="paises" className="py-16 px-6 bg-gradient-to-b from-transparent via-black/20 to-transparent">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
              Comprar <span className="text-[color:var(--accent-gold)]">Army Bomb BTS</span> en tu país
            </h2>
            <p className="mt-3 text-[color:var(--text-secondary)] max-w-2xl mx-auto">
              Selecciona tu país para ver precios, tiempos de envío y opciones de pago específicas
            </p>
          </div>
          <CountrySelector />
        </div>
      </section>

      {/* SEO content section — H2 + ricas keywords */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            ¿Qué es el <span className="text-[color:var(--accent-gold)]">Army Bomb BTS Ver.4</span>?
          </h2>
          <div className="prose prose-invert max-w-none space-y-4 text-[color:var(--text-secondary)]">
            <p className="text-lg leading-relaxed">
              El <strong className="text-[color:var(--text-primary)]">Army Bomb BTS Ver.4</strong> es el Light Stick oficial de la cuarta generación de BTS, lanzado por
              HYBE Corporation a través de Weverse. Es el accesorio definitivo para todo ARMY que asiste a conciertos, fan meetings o quiere mostrar su apoyo al grupo.
            </p>
            <p className="text-lg leading-relaxed">
              Con nuestro servicio de <strong className="text-[color:var(--text-primary)]">Personal Shopper internacional</strong> puedes
              comprar tu Army Bomb desde Latinoamérica sin complicaciones: gestionamos la compra en Weverse, coordinamos el envío vía DHL Express
              y te mantenemos informado por WhatsApp en cada etapa del proceso.
            </p>
          </div>

          <h3 className="text-2xl font-bold mt-12 mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            ¿Por qué comprar con nuestro servicio Personal Shopper?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[color:var(--bg-card)] border border-[color:var(--border)]">
              <ShieldCheck className="w-8 h-8 text-[color:var(--accent-gold)] mb-3" />
              <h4 className="font-bold mb-2">Compra 100% Oficial</h4>
              <p className="text-sm text-[color:var(--text-secondary)]">
                Producto adquirido directamente en Weverse Shop, plataforma oficial de HYBE.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[color:var(--bg-card)] border border-[color:var(--border)]">
              <Truck className="w-8 h-8 text-[color:var(--accent-purple)] mb-3" />
              <h4 className="font-bold mb-2">Envío Internacional DHL</h4>
              <p className="text-sm text-[color:var(--text-secondary)]">
                Envío vía DHL Express con tracking desde Corea del Sur a tu domicilio en Latinoamérica.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[color:var(--bg-card)] border border-[color:var(--border)]">
              <Star className="w-8 h-8 text-[color:var(--accent-pink)] mb-3 fill-current" />
              <h4 className="font-bold mb-2">+47 ARMY satisfechas</h4>
              <p className="text-sm text-[color:var(--text-secondary)]">
                Calificación promedio 4.9/5 en reseñas verificadas de Perú, Chile, Colombia y Argentina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <ReviewsSection reviews={reviews.home} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
