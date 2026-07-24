export const COUNTRIES = ['peru', 'chile', 'colombia', 'argentina'] as const

export type CountryConfig = {
  country: string
  countryCode: string
  currency: string
  locale: string
  hreflang: string
  basePrice: string
  phone: string
  flag: string
  googleDomain: string
  geoRegion: string
  city: string
  cities: string[]
  keywords: string[]
}

export const COUNTRY_CONFIG: Record<string, CountryConfig> = {
  peru: {
    country: 'Perú',
    countryCode: 'PE',
    currency: 'USD',
    locale: 'es-PE',
    hreflang: 'es-PE',
    basePrice: '$205.50 USD',
    phone: '+51',
    flag: '🇵🇪',
    googleDomain: 'google.com.pe',
    geoRegion: 'PE',
    city: 'Lima',
    cities: ['Lima', 'Arequipa', 'Trujillo', 'Cusco', 'Piura', 'Chiclayo'],
    keywords: [
      'army bomb bts peru',
      'army bomb bts precio peru',
      'army bomb ver 4 peru',
      'comprar army bomb bts peru',
      'comprar army bomb peru',
      'bts light stick peru',
      'weverse peru comprar',
      'army bomb bts precio peru 2026',
      'bts merchandise peru',
      'personal shopper bts peru',
      'army bomb bts lima',
      'comprar bts peru',
      'army bomb ver4 peru',
      'light stick bts peru',
      'donde comprar army bomb peru',
      'army bomb bts oficial peru',
      'bts ver 4 peru'
    ]
  },
  chile: {
    country: 'Chile',
    countryCode: 'CL',
    currency: 'USD',
    locale: 'es-CL',
    hreflang: 'es-CL',
    basePrice: '$304.50 USD',
    phone: '+56',
    flag: '🇨🇱',
    googleDomain: 'google.cl',
    geoRegion: 'CL',
    city: 'Santiago',
    cities: ['Santiago', 'Valparaíso', 'Concepción', 'La Serena', 'Antofagasta'],
    keywords: [
      'army bomb bts chile',
      'army bomb bts precio chile',
      'army bomb ver 4 chile',
      'comprar army bomb bts chile',
      'comprar army bomb chile',
      'bts light stick chile',
      'weverse chile comprar',
      'army bomb bts precio chile 2026',
      'bts merchandise chile',
      'personal shopper bts chile',
      'army bomb bts santiago',
      'comprar bts chile',
      'army bomb ver4 chile',
      'light stick bts chile',
      'donde comprar army bomb chile',
      'army bomb bts oficial chile',
      'bts ver 4 chile'
    ]
  },
  colombia: {
    country: 'Colombia',
    countryCode: 'CO',
    currency: 'USD',
    locale: 'es-CO',
    hreflang: 'es-CO',
    basePrice: '$304.50 USD',
    phone: '+57',
    flag: '🇨🇴',
    googleDomain: 'google.com.co',
    geoRegion: 'CO',
    city: 'Bogotá',
    cities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'],
    keywords: [
      'army bomb bts colombia',
      'army bomb bts precio colombia',
      'army bomb ver 4 colombia',
      'comprar army bomb bts colombia',
      'comprar army bomb colombia',
      'bts light stick colombia',
      'weverse colombia comprar',
      'army bomb bts precio colombia 2026',
      'bts merchandise colombia',
      'personal shopper bts colombia',
      'army bomb bts bogota',
      'army bomb bts medellin',
      'comprar bts colombia',
      'army bomb ver4 colombia',
      'light stick bts colombia',
      'donde comprar army bomb colombia',
      'army bomb bts oficial colombia',
      'bts ver 4 colombia'
    ]
  },
  argentina: {
    country: 'Argentina',
    countryCode: 'AR',
    currency: 'USD',
    locale: 'es-AR',
    hreflang: 'es-AR',
    basePrice: '$304.50 USD',
    phone: '+54',
    flag: '🇦🇷',
    googleDomain: 'google.com.ar',
    geoRegion: 'AR',
    city: 'Buenos Aires',
    cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata'],
    keywords: [
      'army bomb bts argentina',
      'army bomb bts precio argentina',
      'army bomb ver 4 argentina',
      'comprar army bomb bts argentina',
      'comprar army bomb argentina',
      'bts light stick argentina',
      'weverse argentina comprar',
      'army bomb bts precio argentina 2026',
      'bts merchandise argentina',
      'personal shopper bts argentina',
      'army bomb bts buenos aires',
      'comprar bts argentina',
      'army bomb ver4 argentina',
      'light stick bts argentina',
      'donde comprar army bomb argentina',
      'army bomb bts oficial argentina',
      'bts ver 4 argentina'
    ]
  }
}

export const PRODUCT_PRICES = {
  armyBomb: 205.50,
  cradle: 22,
  partsBts: 13,
  partsArmy: 13
}

export const FIXED_COSTS = {
  internationalShipping: 69.50,
  serviceFee: 15
}

export const COMMISSION_RATE = 0.05

export function calculateSubtotal(productTotal: number, country: string = 'other') {
  if (country === 'peru') {
    return parseFloat(productTotal.toFixed(2))
  }
  return parseFloat((productTotal + FIXED_COSTS.internationalShipping + FIXED_COSTS.serviceFee).toFixed(2))
}

export function calculateOrderTotal(productTotal: number, country: string = 'other') {
  const subtotal = calculateSubtotal(productTotal, country)
  if (country === 'peru') {
    return subtotal
  }
  const commission = subtotal * COMMISSION_RATE
  return parseFloat((subtotal + commission).toFixed(2))
}

export const SITE_INFO = {
  name: 'Army Bomb BTS',
  legalName: 'Army Bomb BTS — Personal Shopper',
  description: 'Servicio de Personal Shopper independiente para adquirir el BTS Official Light Stick Ver.4 (Army Bomb) y enviarlo a Perú, Chile, Colombia y Argentina.',
  shortDescription: 'Compra gestionada del Army Bomb VER.4 con envío internacional a Latinoamérica.',
  email: 'hola@armybombbts.com',
  whatsapp: '+51944784488',
  whatsappRaw: '51944784488',
  founded: '2024',
  productImage: '/images/army-bomb-ver4.jpg',
  ogImage: '/images/army-bomb-ver4.jpg',
  logo: '/logo.png',
  reviewCount: 47,
  ratingValue: '4.9'
}
