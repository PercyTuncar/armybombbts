/**
 * Contenido único por país: aduana, tiempos de tránsito y FAQ exclusivo.
 * Esta es la fuente de verdad para diferenciar las 4 landing pages.
 * Última verificación de datos aduaneros: julio 2026.
 * Revisar cada 3–4 meses contra fuentes oficiales (SUNAT, Aduana CL/SII, DIAN, AFIP).
 */

export type CountryFAQ = {
  question: string
  answer: string
}

export type CountryContent = {
  /** Nombre del organismo aduanero local */
  customsAgency: string
  /** Texto del bloque "Aduana e impuestos" visible en la página */
  customsText: string
  /** Tiempo de tránsito estimado en días hábiles */
  transitMin: number
  transitMax: number
  /** Texto descriptivo del tiempo de entrega */
  transitText: string
  /** Preguntas frecuentes EXCLUSIVAS de este país (no compartidas con los otros 3) */
  exclusiveFAQ: CountryFAQ[]
  /** Preguntas frecuentes COMUNES a todos los países */
  commonFAQ?: CountryFAQ[]
}

const COMMON_FAQ: CountryFAQ[] = [
  {
    question: '¿Es seguro comprar el Army Bomb a través de Personal Shopper?',
    answer:
      'Sí, es totalmente seguro. Actuamos como intermediarios de compra en Weverse. Gestionamos todo el proceso de forma transparente, te enviamos comprobantes en cada etapa y mantenemos comunicación constante por WhatsApp hasta que recibas tu Army Bomb.'
  },
  {
    question: '¿Qué pasa si no tengo cuenta Weverse?',
    answer:
      'No te preocupes. Si no tienes cuenta Weverse, nosotros creamos una cuenta gratuita a tu nombre para gestionar la compra. Solo necesitas darnos tus datos de envío y nosotros nos encargamos del resto.'
  },
  {
    question: '¿Qué accesorios opcionales puedo agregar?',
    answer:
      'Puedes sumar al mismo pedido: Cradle (soporte oficial) por $22 USD, Parts BTS ver. por $13 USD y Parts ARMY ver. por $13 USD. Los tres se envían en el mismo paquete que el Army Bomb sin costo extra de gestión.'
  },
  {
    question: '¿Es el Army Bomb Ver.4 un producto oficial de BTS?',
    answer:
      'Sí. El Army Bomb Ver.4 es 100% oficial de BTS, fabricado por HYBE Corporation y vendido exclusivamente a través de Weverse Shop. Somos un servicio independiente de Personal Shopper que gestiona la compra para fans en Latinoamérica.'
  },
  {
    question: '¿Cómo funciona el sistema de 2 pagos?',
    answer:
      'El primer pago cubre el producto + flete internacional + tarifa de gestión + comisión de pasarela; lo realizas al confirmar el pedido. El segundo pago corresponde a los aranceles o IVA locales que cobra DHL directamente al entregar el paquete en tu puerta.'
  }
]

export const COUNTRY_CONTENT: Record<string, CountryContent> = {
  peru: {
    customsAgency: 'SUNAT',
    customsText:
      'En Perú, SUNAT aplica el régimen simplificado "Importa Fácil" para paquetes que llegan por courier o Serpost. La regla clave: si el valor del producto (FOB) es de hasta USD 200, tu compra entra libre de aranceles y de IGV. El Army Bomb Ver.4 tiene un valor cercano a ese umbral, por lo que en la mayoría de los casos no se generan cobros adicionales; si sumas accesorios como el Cradle o los Parts, el valor total puede superar el límite y corresponder un pago adicional de aduana (aproximadamente 4% de arancel + 18% de IGV sobre el valor CIF, cuando aplica). Te avisamos el cálculo estimado antes de confirmar tu compra, para que no haya sorpresas al recibir el paquete.',
    transitMin: 7,
    transitMax: 18,
    transitText: 'Entre 7 y 18 días hábiles vía DHL Express desde Corea del Sur hasta Lima y provincias.',
    exclusiveFAQ: [
      {
        question: '¿Pago impuestos en Perú por comprar el Army Bomb BTS?',
        answer:
          'El Army Bomb Ver.4 tiene un valor cercano al umbral libre de impuestos de SUNAT (USD 200 FOB bajo el régimen Importa Fácil para envíos por courier). Si tu pedido incluye solo el producto base, en la mayoría de los casos no se generan aranceles adicionales; si agregas accesorios (Cradle, Parts) el valor total puede superar el umbral y corresponder un pago adicional de aranceles + IGV en aduana. Te lo confirmamos antes de tu compra.'
      },
      {
        question: '¿Qué pasa si SUNAT retiene mi paquete en Perú?',
        answer:
          'Si tu envío supera el umbral de Importa Fácil o requiere revisión, SUNAT puede solicitar el pago de tributos antes de liberar el paquete. Te acompañamos durante todo ese proceso y te avisamos apenas haya una notificación, para que no pierdas tu paquete por plazos de respuesta.'
      },
      {
        question: '¿Cuánto cuesta el Army Bomb BTS en Perú?',
        answer:
          'El precio total en Perú es $205.50 USD, que incluye el producto oficial Army Bomb Ver.4 con toda la gestión de compra en Weverse y envío internacional. Para Perú no se aplican cargos adicionales de flete ni tarifa de gestión: el precio ya los incluye.'
      }
    ],
    commonFAQ: COMMON_FAQ
  },

  chile: {
    customsAgency: 'Aduana de Chile / SII',
    customsText:
      'En Chile, la franquicia que antes eximía de IVA a las compras internacionales menores a USD 41 fue eliminada. En la práctica, esto significa que hoy casi todas las importaciones —incluido el Army Bomb— quedan afectas al IVA (19%), que se cobra al momento de la entrega, de forma independiente al precio que pagas en esta página. No es un cobro adicional nuestro: es un impuesto que fija el Servicio de Impuestos Internos (SII) y que cobra el courier (DHL) directamente al recibir el paquete. Te lo explicamos en detalle antes de comprar para que sepas exactamente qué esperar.',
    transitMin: 7,
    transitMax: 21,
    transitText: 'Entre 7 y 21 días hábiles vía DHL Express desde Corea del Sur hasta Santiago, Valparaíso, Concepción y el resto de Chile.',
    exclusiveFAQ: [
      {
        question: '¿Por qué en Chile se cobra IVA si en otros países no?',
        answer:
          'Chile eliminó la exención de IVA para compras menores a USD 41, por lo que actualmente casi todas las importaciones —incluido el Army Bomb— quedan afectas a IVA (19%), que se paga al courier al momento de la entrega, de forma independiente al precio que pagas en nuestra web.'
      },
      {
        question: '¿Cuánto cuesta el Army Bomb BTS en Chile?',
        answer:
          'El precio total en Chile es $304.50 USD, que incluye: producto base Army Bomb Ver.4 ($205.50 USD), flete internacional DHL desde Corea del Sur ($69.50 USD), tarifa de gestión Personal Shopper ($15.00 USD) y comisión de pasarela (5%). El IVA chileno (19%) se cobra por separado al recibir el paquete.'
      },
      {
        question: '¿A qué ciudades de Chile envían el Army Bomb?',
        answer:
          'Enviamos a todo Chile vía DHL Express: Santiago, Valparaíso, Concepción, La Serena, Antofagasta y el resto de regiones. El tracking es en tiempo real desde Corea del Sur hasta tu domicilio.'
      }
    ],
    commonFAQ: COMMON_FAQ
  },

  colombia: {
    customsAgency: 'DIAN',
    customsText:
      'En Colombia, la DIAN regula las importaciones de bajo valor bajo el régimen de envíos urgentes / mínima cuantía. El umbral libre de aranceles no es igual para todos los países de origen: varía según el acuerdo comercial vigente entre Colombia y el país desde donde se envía el paquete. Como el Army Bomb se envía desde Corea del Sur, el cálculo exacto puede variar caso a caso, y preferimos ser honestos: no prometemos un monto fijo sin confirmarlo. Antes de que compres, te indicamos el cálculo estimado según la normativa vigente de la DIAN, y te acompañamos si en algún momento tu paquete requiere el pago de un arancel adicional.',
    transitMin: 8,
    transitMax: 22,
    transitText: 'Entre 8 y 22 días hábiles vía DHL Express desde Corea del Sur hasta Bogotá, Medellín, Cali y el resto de Colombia.',
    exclusiveFAQ: [
      {
        question: '¿Cuánto cobra la DIAN por este envío a Colombia?',
        answer:
          'El monto exacto depende del régimen de mínima cuantía vigente y del origen del envío (en nuestro caso, Corea del Sur). No prometemos una cifra fija porque el cálculo de la DIAN puede variar; te mantenemos informado durante el proceso y resolvemos cualquier duda antes de que decidas comprar.'
      },
      {
        question: '¿Cuánto cuesta el Army Bomb BTS en Colombia?',
        answer:
          'El precio total en Colombia es $304.50 USD, que incluye: producto base Army Bomb Ver.4 ($205.50 USD), flete internacional DHL ($69.50 USD), tarifa de gestión Personal Shopper ($15.00 USD) y comisión de pasarela (5%). Los aranceles de la DIAN se calculan caso a caso y los informamos antes de confirmar.'
      },
      {
        question: '¿A qué ciudades de Colombia envían el Army Bomb?',
        answer:
          'Enviamos a toda Colombia vía DHL Express: Bogotá, Medellín, Cali, Barranquilla, Cartagena y el resto del país. Rastreo en tiempo real incluido desde Corea del Sur hasta tu puerta.'
      }
    ],
    commonFAQ: COMMON_FAQ
  },

  argentina: {
    customsAgency: 'AFIP / Aduana Argentina',
    customsText:
      'En Argentina, AFIP y Aduana regulan las compras internacionales por courier bajo el régimen de "puerta a puerta" para pequeños envíos. La regla es clara: si el valor total de tu compra (incluyendo el flete) es menor a USD 400, tu envío queda exento de aranceles e impuestos de importación, y solo corresponde el pago del IVA. El valor total de esta compra es de USD 304.50, por lo que no pagas aranceles de importación, únicamente el IVA que corresponda al momento de la entrega. El régimen permite envíos de hasta USD 3.000 por paquete, muy por encima de lo que necesitas para este pedido.',
    transitMin: 8,
    transitMax: 21,
    transitText: 'Entre 8 y 21 días hábiles vía DHL Express desde Corea del Sur hasta Buenos Aires, Córdoba, Rosario y el resto de Argentina.',
    exclusiveFAQ: [
      {
        question: '¿Pago aranceles en Argentina por este envío?',
        answer:
          'No. El valor total de esta compra (USD 304.50, incluyendo flete) está por debajo del umbral de USD 400 que exige el régimen de puerta a puerta de AFIP/Aduana para envíos por courier, por lo que no corresponde el pago de aranceles ni tasas de importación. Solo pagas el IVA correspondiente al momento de recibir el paquete.'
      },
      {
        question: '¿Cuánto cuesta el Army Bomb BTS en Argentina?',
        answer:
          'El precio total en Argentina es $304.50 USD, que incluye: producto base Army Bomb Ver.4 ($205.50 USD), flete internacional DHL ($69.50 USD), tarifa de gestión Personal Shopper ($15.00 USD) y comisión de pasarela (5%). Al estar por debajo del umbral de USD 400 del régimen AFIP de puerta a puerta, no se aplican aranceles adicionales.'
      },
      {
        question: '¿A qué ciudades de Argentina envían el Army Bomb?',
        answer:
          'Enviamos a toda Argentina vía DHL Express: Buenos Aires, Córdoba, Rosario, Mendoza, La Plata y el interior del país. Incluye tracking en tiempo real desde Corea del Sur hasta tu domicilio.'
      }
    ],
    commonFAQ: COMMON_FAQ
  }
}
