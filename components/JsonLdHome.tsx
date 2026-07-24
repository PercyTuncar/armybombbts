import { calculateOrderTotal, COUNTRY_CONFIG, FIXED_COSTS, SITE_INFO } from '../lib/constants'
import type { Review } from '../lib/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export default function JsonLdHome({ reviews = [] as Review[] }: { reviews?: Review[] }) {
  const productImage = `${SITE_URL}${SITE_INFO.productImage}`
  const shippingPrice = FIXED_COSTS.internationalShipping.toFixed(2)
  const baseProductPrice = 205.50
  const peruPrice = calculateOrderTotal(baseProductPrice, 'peru')
  const otherCountryPrice = calculateOrderTotal(baseProductPrice, 'other')
  const reviewCount = reviews.length
  const ratingValue = SITE_INFO.ratingValue

  const countriesArray = Object.values(COUNTRY_CONFIG)

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_INFO.name,
    alternateName: ['Army Bomb BTS Personal Shopper', 'BTS Light Stick LATAM'],
    description: SITE_INFO.description,
    inLanguage: ['es-PE', 'es-CL', 'es-CO', 'es-AR', 'es'],
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }

  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}#product`,
    name: 'Army Bomb BTS Ver.4 — Light Stick Oficial — Envío a Latinoamérica',
    alternateName: [
      'Army Bomb VER.4',
      'BTS Official Light Stick VER.4',
      'BTS Army Bomb',
      'Light Stick BTS'
    ],
    description: `BTS Official Light Stick Ver.4 (Army Bomb) — Servicio de Personal Shopper independiente con envío internacional a Perú, Chile, Colombia y Argentina. Precio base desde $${baseProductPrice.toFixed(2)} USD, con total desde $${peruPrice.toFixed(2)} USD en Perú y $${otherCountryPrice.toFixed(2)} USD en los demás países.`,
    image: [
      productImage,
      `${SITE_URL}/images/cradle.jpg`,
      `${SITE_URL}/images/parts-bts.jpg`,
      `${SITE_URL}/images/parts-army.jpg`
    ],
    brand: {
      '@type': 'Brand',
      name: 'BTS / HYBE',
      logo: `${SITE_URL}${SITE_INFO.logo}`
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'HYBE Corporation',
      url: 'https://hybecorp.com'
    },
    sku: 'ARMY-BOMB-VER4-LATAM',
    mpn: 'ARMYBOMB-V4-OFFICIAL',
    gtin: '8809932194595',
    category: 'Música > Merchandising > K-pop > BTS > Light Sticks',
    audience: {
      '@type': 'PeopleAudience',
      name: 'ARMY BTS Fans Latinoamérica'
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Versión', value: 'Ver.4' },
      { '@type': 'PropertyValue', name: 'Tipo', value: 'Official Light Stick' },
      { '@type': 'PropertyValue', name: 'Origen', value: 'Corea del Sur (Weverse)' },
      { '@type': 'PropertyValue', name: 'Servicio', value: 'Personal Shopper Internacional' }
    ],
offers: {
       '@type': 'AggregateOffer',
       priceCurrency: 'USD',
       lowPrice: peruPrice.toFixed(2),
       highPrice: otherCountryPrice.toFixed(2),
       offerCount: countriesArray.length,
       offers: countriesArray.map((c) => ({
         '@type': 'Offer',
         url: `${SITE_URL}/${c.country.toLowerCase().replace('ú', 'u').replace('é', 'e')}`,
         priceCurrency: 'USD',
         price: c.country.toLowerCase() === 'perú' || c.country.toLowerCase() === 'peru' ? peruPrice.toFixed(2) : otherCountryPrice.toFixed(2),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        areaServed: { '@type': 'Country', name: c.country, identifier: c.countryCode }
      }))
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      reviewCount: String(reviewCount),
      bestRating: '5',
      worstRating: '1'
    },
    review: reviews.slice(0, 10).map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      datePublished: '2026-05-01',
      reviewBody: r.text,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.rating),
        bestRating: '5',
        worstRating: '1'
      }
    }))
  }

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}#faq`,
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Cuánto cuesta el Army Bomb BTS en Latinoamérica?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `El precio del Army Bomb BTS Ver.4 desde $${peruPrice.toFixed(2)} USD en Perú y $${otherCountryPrice.toFixed(2)} USD en los demás países incluye el producto base ($${baseProductPrice.toFixed(2)} USD), flete internacional desde Weverse ($${shippingPrice}), tarifa de gestión ($${FIXED_COSTS.serviceFee.toFixed(2)}) y comisión de pasarela (5%). Disponible para Perú, Chile, Colombia y Argentina.`
        }
      },
      {
        '@type': 'Question',
        name: '¿A qué países envían el Army Bomb BTS?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Enviamos a Perú (Lima y provincias), Chile (Santiago, Valparaíso, etc.), Colombia (Bogotá, Medellín, etc.) y Argentina (Buenos Aires, Córdoba, etc.). Cada país tiene una página dedicada con información específica.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Cómo funciona el servicio de Personal Shopper?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Somos intermediarios de compra: 1) Tú nos haces el pedido, 2) Nosotros compramos el Army Bomb en Weverse usando tu cuenta o creando una nueva, 3) Recibimos el producto en Corea, 4) Te lo enviamos vía DHL con tracking, 5) Pagas los aranceles a DHL al recibir.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Es seguro comprar a través de Personal Shopper?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Sí. Operamos como servicio independiente de gestión de compras. Mantenemos comunicación constante por WhatsApp, enviamos comprobantes en cada paso y tenemos ${reviewCount} reseñas verificadas con calificación promedio de 4.9/5.`
        }
      },
      {
        '@type': 'Question',
        name: '¿Cuándo llega el Army Bomb a Latinoamérica?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'La preventa oficial tiene envío estimado para junio de 2026 desde Corea del Sur. El tiempo de tránsito vía DHL Express es de 7 a 21 días hábiles dependiendo del país de destino y los procesos aduaneros.'
        }
      }
    ]
  }

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}#countries`,
    name: 'Army Bomb BTS por País',
    description: 'Páginas oficiales del servicio Personal Shopper Army Bomb BTS para cada país de Latinoamérica',
    numberOfItems: countriesArray.length,
    itemListElement: countriesArray.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `Army Bomb BTS ${c.country}`,
      url: `${SITE_URL}/${c.country.toLowerCase().replace('ú', 'u').replace('é', 'e')}`
    }))
  }

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL }
    ]
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  )
}