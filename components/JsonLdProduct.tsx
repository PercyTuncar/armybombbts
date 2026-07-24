import { calculateOrderTotal, FIXED_COSTS, COUNTRY_CONFIG, SITE_INFO } from '../lib/constants'
import { COUNTRY_CONTENT } from '../lib/country-content'
import type { Review } from '../lib/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export default function JsonLdProduct({
  country = 'peru',
  reviews = [] as Review[]
}: {
  country?: string
  reviews?: Review[]
}) {
  const cfg = COUNTRY_CONFIG[country] || COUNTRY_CONFIG.peru
  const content = COUNTRY_CONTENT[country] || COUNTRY_CONTENT.peru
  const pageUrl = `${SITE_URL}/${country}`
  const productImage = `${SITE_URL}${SITE_INFO.productImage}`
  const productPrice = 205.50
  const totalPrice = calculateOrderTotal(productPrice, country)
  const shippingPrice = country === 'peru' ? '0.00' : FIXED_COSTS.internationalShipping.toFixed(2)

  const reviewCount = reviews.length
  const ratingValue = SITE_INFO.ratingValue

  // Merge exclusive + common FAQ for this country
  const allFAQ = [
    ...(content.exclusiveFAQ || []),
    ...(content.commonFAQ || [])
  ]

  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: `Army Bomb BTS Ver.4 — Light Stick Oficial — Envío a ${cfg.country}`,
    alternateName: [
      'Army Bomb VER.4',
      'BTS Official Light Stick VER.4',
      'BTS Army Bomb',
      `Army Bomb ${cfg.country}`
    ],
    description: `BTS Official Light Stick Ver.4 (Army Bomb) — Servicio de Personal Shopper independiente con envío internacional a ${cfg.country}. Precio total ${cfg.basePrice} que incluye el producto base ($${productPrice.toFixed(2)} USD), flete internacional ($${shippingPrice} USD), tarifa de gestión ($${FIXED_COSTS.serviceFee.toFixed(2)} USD) y comisión pasarela (5%). Compra segura, gestión profesional en Weverse, envío vía DHL Express. ${content.transitText}`,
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
    sku: `ARMY-BOMB-VER4-${cfg.countryCode}`,
    mpn: 'ARMYBOMB-V4-OFFICIAL',
    gtin: '8809932194595',
    productID: `armybombbts-${country}-ver4`,
    category: 'Música > Merchandising > K-pop > BTS > Light Sticks',
    audience: {
      '@type': 'PeopleAudience',
      name: 'ARMY BTS Fans',
      geographicArea: {
        '@type': 'Country',
        name: cfg.country
      }
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Versión', value: 'Ver.4' },
      { '@type': 'PropertyValue', name: 'Tipo', value: 'Official Light Stick' },
      { '@type': 'PropertyValue', name: 'Origen', value: 'Corea del Sur (Weverse)' },
      { '@type': 'PropertyValue', name: 'Servicio', value: 'Personal Shopper Internacional' },
      { '@type': 'PropertyValue', name: 'Aduana local', value: content.customsAgency }
    ],
    offers: {
      '@type': 'Offer',
      '@id': `${pageUrl}#offer`,
      url: pageUrl,
      priceCurrency: 'USD',
      price: totalPrice.toFixed(2),
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: totalPrice.toFixed(2),
        priceCurrency: 'USD',
        valueAddedTaxIncluded: false
      },
      priceValidUntil: '2026-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: cfg.country,
        identifier: cfg.countryCode
      },
      eligibleRegion: {
        '@type': 'Country',
        name: cfg.country,
        identifier: cfg.countryCode
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: shippingPrice,
          currency: 'USD'
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: cfg.countryCode
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 8,
            unitCode: 'DAY'
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: content.transitMin,
            maxValue: content.transitMax,
            unitCode: 'DAY'
          }
        }
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: cfg.countryCode,
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        merchantReturnLink: `${SITE_URL}/legal/terminos`
      }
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
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_INFO.name
      }
    }))
  }

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: allFAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  }

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: `Army Bomb BTS ${cfg.country}`, item: pageUrl }
    ]
  }

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: `Servicio Personal Shopper Army Bomb BTS — ${cfg.country}`,
    serviceType: 'Personal Shopper Internacional',
    description: `Servicio profesional de Personal Shopper para adquirir el Army Bomb BTS Ver.4 desde Weverse y enviarlo a ${cfg.country} con gestión completa de importación. ${content.transitText}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: {
      '@type': 'Country',
      name: cfg.country,
      identifier: cfg.countryCode
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: pageUrl,
      servicePhone: SITE_INFO.whatsapp
    },
    offers: { '@id': `${pageUrl}#offer` }
  }

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Army Bomb BTS ${cfg.country} 2026 — Precio ${cfg.basePrice} y Envío DHL`,
    description: `Compra el Army Bomb BTS Ver.4 desde ${cfg.country}. Servicio Personal Shopper desde ${cfg.basePrice} con envío internacional DHL Express incluido. ${content.transitText}`,
    inLanguage: cfg.locale,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: productImage
    },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    mainEntity: { '@id': `${pageUrl}#product` }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpage) }} />
    </>
  )
}