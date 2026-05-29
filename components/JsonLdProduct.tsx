import { FIXED_COSTS, COUNTRY_CONFIG, SITE_INFO } from '../lib/constants'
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
  const pageUrl = `${SITE_URL}/${country}`
  const productImage = `${SITE_URL}${SITE_INFO.productImage}`
  const productPrice = 35
  const subtotalPrice = productPrice + FIXED_COSTS.internationalShipping + FIXED_COSTS.serviceFee
  const totalPrice = parseFloat((subtotalPrice * 1.05).toFixed(2))
  const shippingPrice = FIXED_COSTS.internationalShipping.toFixed(2)

  const reviewCount = Math.max(reviews.length, SITE_INFO.reviewCount)
  const ratingValue = SITE_INFO.ratingValue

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
    description: `BTS Official Light Stick Ver.4 (Army Bomb) — Servicio de Personal Shopper independiente con envío internacional a ${cfg.country}. Precio total desde $${totalPrice.toFixed(2)} USD que incluye el producto ($${productPrice}), flete internacional ($${shippingPrice}), tarifa de gestión ($${FIXED_COSTS.serviceFee}) y comisión pasarela (5%). Compra segura, gestión profesional en Weverse, envío vía DHL.`,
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
      {
        '@type': 'PropertyValue',
        name: 'Versión',
        value: 'Ver.4'
      },
      {
        '@type': 'PropertyValue',
        name: 'Tipo',
        value: 'Official Light Stick'
      },
      {
        '@type': 'PropertyValue',
        name: 'Origen',
        value: 'Corea del Sur (Weverse)'
      },
      {
        '@type': 'PropertyValue',
        name: 'Servicio',
        value: 'Personal Shopper Internacional'
      }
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
      seller: {
        '@type': 'Organization',
        name: SITE_INFO.legalName,
        url: SITE_URL
      },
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
            minValue: 7,
            maxValue: 21,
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
    mainEntity: [
      {
        '@type': 'Question',
        name: `¿Cuánto cuesta el Army Bomb BTS en ${cfg.country}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `El precio total del Army Bomb BTS Ver.4 en ${cfg.country} desde $${totalPrice.toFixed(2)} USD incluye: producto oficial ($${productPrice} USD), flete internacional desde Weverse ($${shippingPrice} USD), tarifa de gestión ($${FIXED_COSTS.serviceFee} USD) y comisión de pasarela (5%).`
        }
      },
      {
        '@type': 'Question',
        name: `¿Cómo comprar el Army Bomb BTS desde ${cfg.country}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Para comprar el Army Bomb BTS desde ${cfg.country} usa nuestro servicio de Personal Shopper: 1) Selecciona el producto, 2) Completa tus datos de envío, 3) Te enviamos el link de pago por WhatsApp, 4) Gestionamos la compra en Weverse y coordinamos el envío internacional vía DHL hasta ${cfg.city}.`
        }
      },
      {
        '@type': 'Question',
        name: '¿Es seguro comprar el Army Bomb a través de Personal Shopper?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí, es totalmente seguro. Actuamos como intermediarios de compra autorizados en Weverse. Gestionamos todo el proceso de forma transparente, te enviamos comprobantes en cada etapa y mantenemos comunicación constante por WhatsApp hasta que recibas tu Army Bomb.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Qué pasa si no tengo cuenta Weverse?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No te preocupes. Si no tienes cuenta Weverse, nosotros creamos una cuenta gratuita a tu nombre para gestionar la compra. Solo necesitas darnos tus datos de envío y nosotros nos encargamos del resto.'
        }
      },
      {
        '@type': 'Question',
        name: `¿Cuánto tiempo tarda el envío del Army Bomb a ${cfg.country}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `El envío del Army Bomb BTS a ${cfg.country} tarda entre 7 y 21 días hábiles desde Corea del Sur vía DHL Express. La preventa actual tiene fecha estimada de envío en junio de 2026.`
        }
      },
      {
        '@type': 'Question',
        name: `¿Quién paga los impuestos de aduana en ${cfg.country}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `El cliente es responsable de los aranceles e impuestos de aduana que cobre DHL en ${cfg.country} al momento de la entrega. Este es el segundo pago del sistema y varía según el valor declarado y las regulaciones locales.`
        }
      },
      {
        '@type': 'Question',
        name: '¿Qué accesorios incluye el Army Bomb Ver.4?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El Army Bomb Ver.4 oficial incluye el light stick. De forma opcional puedes agregar accesorios oficiales: Cradle (soporte) por $22 USD, Parts BTS ver. por $13 USD y Parts ARMY ver. por $13 USD. Todos pueden enviarse juntos en el mismo paquete.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Es el Army Bomb un producto oficial de BTS?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí. El Army Bomb Ver.4 es 100% oficial de BTS, fabricado por HYBE Corporation y vendido exclusivamente a través de Weverse Shop. Nosotros somos un servicio independiente de Personal Shopper que gestiona la compra para fans en Latinoamérica.'
        }
      }
    ]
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
    description: `Servicio profesional de Personal Shopper para adquirir el Army Bomb BTS Ver.4 desde Weverse y enviarlo a ${cfg.country} con gestión completa de importación.`,
    provider: {
      '@type': 'Organization',
      name: SITE_INFO.legalName,
      url: SITE_URL
    },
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
    offers: {
      '@type': 'Offer',
      price: totalPrice,
      priceCurrency: 'USD',
      url: pageUrl
    }
  }

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Army Bomb BTS ${cfg.country} | Precio ${cfg.basePrice} | Compra Segura 2026`,
    description: `Compra el Army Bomb BTS Ver.4 desde ${cfg.country}. Servicio Personal Shopper desde ${cfg.basePrice} USD con envío internacional incluido.`,
    inLanguage: cfg.locale,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: SITE_INFO.name
    },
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