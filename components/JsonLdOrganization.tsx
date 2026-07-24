import { SITE_INFO, COUNTRY_CONFIG } from '../lib/constants'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'

export default function JsonLdOrganization() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_INFO.name,
    legalName: SITE_INFO.legalName,
    alternateName: ['Army Bomb BTS Personal Shopper', 'BTS Light Stick LATAM'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${SITE_INFO.logo}`,
      width: '512',
      height: '512'
    },
    image: `${SITE_URL}${SITE_INFO.productImage}`,
    description: SITE_INFO.description,
    foundingDate: SITE_INFO.founded,
    email: SITE_INFO.email,
    telephone: SITE_INFO.whatsapp,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lima',
      addressCountry: 'PE'
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_INFO.whatsapp,
        contactType: 'customer service',
        contactOption: 'TollFree',
        areaServed: ['PE', 'CL', 'CO', 'AR'],
        availableLanguage: ['Spanish', 'es']
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        url: `https://wa.me/${SITE_INFO.whatsappRaw}`,
        areaServed: ['PE', 'CL', 'CO', 'AR'],
        availableLanguage: ['Spanish', 'es']
      }
    ],
    areaServed: Object.values(COUNTRY_CONFIG).map((c) => ({
      '@type': 'Country',
      name: c.country,
      identifier: c.countryCode
    })),
    knowsLanguage: ['es', 'es-PE', 'es-CL', 'es-CO', 'es-AR'],
    knowsAbout: [
      'BTS',
      'K-pop',
      'Army Bomb',
      'Light Stick',
      'Weverse',
      'Personal Shopper',
      'Importación Internacional',
      'HYBE',
      'BTS Merchandise'
    ],
    sameAs: [
      `https://wa.me/${SITE_INFO.whatsappRaw}`
    ]
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_INFO.name,
    alternateName: ['Army Bomb BTS Personal Shopper', 'BTS Light Stick LATAM'],
    description: SITE_INFO.description,
    inLanguage: ['es-PE', 'es-CL', 'es-CO', 'es-AR', 'es'],
    publisher: { '@id': `${SITE_URL}/#organization` }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  )
}
