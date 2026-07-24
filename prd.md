Actúa como un equipo completo de desarrollo: **Arquitecto Full-Stack Senior + Especialista SEO Técnico + UI/UX Designer de alto nivel**. Tu objetivo es construir una **Landing Page de e-commerce de alta conversión** para el dominio `armybombbts.com`, desplegada en **Cloudflare Pages con Edge Runtime**.

El negocio es un **servicio de Personal Shopper independiente** (compra proxy): actuamos como intermediarios para adquirir el **BTS OFFICIAL LIGHT STICK VER.4 (ARMY BOMB VER.4)** en Weverse y gestionamos la importación a Latinoamérica. **No somos distribuidores oficiales de HYBE ni Weverse.**

---

## PARTE 1 — ARQUITECTURA TÉCNICA (NEXT.JS + CLOUDFLARE)@

### Stack Tecnológico
- **Framework:** Next.js 15 con App Router
- **Lenguaje:** TypeScript (strict mode)
- **Estilos:** Tailwind CSS v4
- **Componentes UI:** shadcn/ui
- **Runtime:** Edge (compatible con Cloudflare Pages)
- **Fuentes:** Google Fonts vía `next/font` (NO Inter, NO Roboto — ver sección de diseño)
- **Imágenes:** `next/image` con optimización
- **Formularios:** React Hook Form + Zod (validación estricta)

### Estructura de Rutas

```
app/
├── page.tsx                    ← HOME PAGE (selector de país)
├── layout.tsx                  ← Root layout con fuentes y metadata base
├── peru/
│   ├── page.tsx                ← Landing Perú
│   └── layout.tsx              ← Metadata específica Perú
├── chile/
│   ├── page.tsx                ← Landing Chile
│   └── layout.tsx              ← Metadata específica Chile
├── colombia/
│   ├── page.tsx                ← Landing Colombia
│   └── layout.tsx              ← Metadata específica Colombia
├── argentina/
│   ├── page.tsx                ← Landing Argentina
│   └── layout.tsx              ← Metadata específica Argentina
└── components/
    ├── ProductCard.tsx
    ├── CartSidebar.tsx
    ├── CheckoutForm.tsx
    ├── DisclaimerBox.tsx
    ├── ReviewsSection.tsx
    ├── CountrySelector.tsx
    ├── JsonLdProduct.tsx
    └── Footer.tsx
```

### Configuración Cloudflare Pages
```javascript
// next.config.ts
import type { NextConfig } from 'next'
const config: NextConfig = {
  output: 'edge',
  experimental: { ppr: true },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'weverse.io' }]
  }
}
export default config
```

**Archivo `wrangler.toml`** debe incluir:
```toml
name = "armybombbts"
compatibility_date = "2025-01-01"
compatibility_flags = ["nodejs_compat"]
pages_build_output_dir = ".vercel/output/static"
```

---

## PARTE 2 — MODELO DE NEGOCIO Y LÓGICA DEL CARRITO

### Catálogo de Productos (todos en USD)

| Producto | Tipo | Precio |
|---|---|---|
| BTS OFFICIAL LIGHT STICK VER.4 | Principal | $35.00 |
| CRADLE (soporte) | Complemento | $22.00 |
| PARTS - BTS ver. | Complemento | $13.00 |
| PARTS - ARMY ver. | Complemento | $13.00 |

### Costos Fijos del Servicio (siempre presentes)

| Concepto | Precio |
|---|---|
| Flete Internacional (Weverse Shipping) | $49.50 |
| Tarifa de Gestión Personal Shopper | $39.00 |

### Fórmula del Carrito
```
Total Parte 1 (pagar HOY) = Suma de productos seleccionados + $49.50 (flete) + $39.00 (gestión)

Ejemplo mínimo (solo producto principal):
$35.00 + $49.50 + $39.00 + 5% comisión = $205.50 USD
```

### Flujo del Carrito (UX obligatorio)
1. El usuario llega a `/[país]`
2. Ve el **Army Bomb VER.4** como producto principal con botón "Agregar al carrito"
3. **Inmediatamente debajo** aparece la sección **"Mejora tu experiencia"** con los 3 complementos mostrados como cards atractivos con checkbox o botón de agregar
4. Un **carrito lateral (sidebar/drawer)** se abre al agregar cualquier producto
5. El carrito muestra el desglose completo: productos + flete + gestión + **Total Parte 1**
6. Botón "Proceder al Checkout" lleva al formulario
7. Al confirmar → serialización y redirección a WhatsApp

---

## PARTE 3 — SEO TÉCNICO DETALLADO (POSICIONAMIENTO #1 POR PAÍS)

### Estrategia General
El objetivo es posicionar **cada página de país en el primer resultado de Google** para búsquedas como:
- "army bomb bts precio perú"
- "comprar army bomb bts chile"
- "army bomb ver 4 colombia"
- "army bomb bts argentina precio"
- "army bomb bts" (home page, todos los países)

### Implementación con `generateMetadata` por Ruta

```typescript
// Configuración base por país
const COUNTRY_CONFIG = {
  peru: {
    country: 'Perú',
    currency: 'USD',
    locale: 'es-PE',
    hreflang: 'es-PE',
    basePrice: '$99 USD',
    phone: '+51',
    flag: '🇵🇪',
    googleDomain: 'google.com.pe',
    keywords: [
      'army bomb bts peru',
      'army bomb ver 4 peru',
      'comprar army bomb bts peru',
      'bts light stick peru',
      'weverse peru comprar',
      'army bomb bts precio peru 2026',
      'bts merchandise peru',
      'personal shopper bts peru'
    ]
  },
  chile: { /* análogo */ },
  colombia: { /* análogo */ },
  argentina: { /* análogo */ }
}

// generateMetadata para cada ruta /[país]
export async function generateMetadata({ params }) {
  const config = COUNTRY_CONFIG[params.country]
  return {
    title: `Army Bomb BTS ${config.country} | Precio ${config.basePrice} | Compra Segura 2026`,
    description: `El ARMY BOMB VER.4 ya está disponible en ${config.country}. Compra segura con Personal Shopper. Precio total desde ${config.basePrice} USD incluyendo gestión e importación. Envío jun. 2026.`,
    keywords: config.keywords,
    openGraph: {
      title: `Army Bomb BTS Ver.4 — Envío a ${config.country}`,
      description: `Servicio de Personal Shopper para ${config.country}. Gestión completa de compra en Weverse + importación.`,
      url: `https://armybombbts.com/${params.country}`,
      siteName: 'Army Bomb BTS',
      images: [{ url: '/og-image-army-bomb.jpg', width: 1200, height: 630 }],
      locale: config.locale,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: `Army Bomb BTS Ver.4 para ${config.country}`,
      description: `Compra segura desde ${config.basePrice} USD`,
      images: ['/og-image-army-bomb.jpg']
    },
    alternates: {
      canonical: `https://armybombbts.com/${params.country}`,
      languages: {
        'es-PE': 'https://armybombbts.com/peru',
        'es-CL': 'https://armybombbts.com/chile',
        'es-CO': 'https://armybombbts.com/colombia',
        'es-AR': 'https://armybombbts.com/argentina',
        'x-default': 'https://armybombbts.com'
      }
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' }
    },
    verification: {
      google: 'TU_GOOGLE_SEARCH_CONSOLE_TOKEN'
    }
  }
}
```

### JSON-LD Estructurado (Datos Enriquecidos — CRÍTICO para Google)

Implementar un componente `<JsonLdProduct />` que inyecte en el `<head>` los siguientes schemas para **cada página de país Y la home page**:

#### Schema 1: Product (con AggregateRating y Offers)
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "BTS Official Light Stick VER.4 (Army Bomb) - Personal Shopper [País]",
  "description": "Servicio de compra gestionada del BTS Official Light Stick Ver.4 con envío internacional a [País]. Incluye flete desde Weverse y tarifa de gestión.",
  "image": "https://armybombbts.com/images/army-bomb-ver4.jpg",
  "brand": {
    "@type": "Brand",
    "name": "BTS / HYBE (via Personal Shopper)"
  },
  "sku": "ARMY-BOMB-VER4-[PAIS]",
  "offers": {
    "@type": "Offer",
    "url": "https://armybombbts.com/[pais]",
    "priceCurrency": "USD",
    "price": "99.00",
    "priceValidUntil": "2026-12-31",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Army Bomb BTS — Personal Shopper"
    },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": {
        "@type": "MonetaryAmount",
        "value": "35.00",
        "currency": "USD"
      },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": {
          "@type": "QuantitativeValue",
          "minValue": 1,
          "maxValue": 8,
          "unitCode": "DAY"
        }
      }
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "47",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Valentina M." },
      "reviewRating": { "@type": "Rating", "ratingValue": "5" },
      "reviewBody": "Todo llegó perfecto y el proceso fue muy claro. El Army Bomb es hermoso, valió cada peso."
    }
    // ... más reviews hardcodeadas (mínimo 8 por página)
  ]
}
```

#### Schema 2: FAQPage (boost SEO con preguntas frecuentes)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta el Army Bomb BTS en [País]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El precio total desde $99 USD incluye el producto, flete internacional desde Weverse y nuestra tarifa de gestión."
      }
    },
    {
      "@type": "Question",
      "name": "¿Es seguro comprar el Army Bomb a través de Personal Shopper?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. Actuamos como intermediarios de compra en Weverse. Gestionamos todo el proceso y te mantenemos informado en cada paso."
      }
    }
    // 3-5 preguntas más por página
  ]
}
```

#### Schema 3: BreadcrumbList (para home y páginas de país)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://armybombbts.com" },
    { "@type": "ListItem", "position": 2, "name": "Army Bomb BTS Perú", "item": "https://armybombbts.com/peru" }
  ]
}
```

### Optimizaciones SEO Adicionales
- **`sitemap.xml`** generado dinámicamente en `app/sitemap.ts` con todas las rutas, `lastModified` y `priority: 0.9`
- **`robots.txt`** en `app/robots.ts` permitiendo todo y apuntando al sitemap
- **Hreflang** en todas las páginas cruzando los 4 países
- **Velocidad:** todo el CSS crítico inline, imágenes WebP con `priority` en el hero, prefetch de rutas de país
- **Heading structure:** H1 único por página con la keyword principal, H2 para secciones
- **URL canónica** exacta en cada página

---

## PARTE 4 — DISEÑO UI/UX (ALTA CALIDAD Y ALTA CONVERSIÓN)

### Filosofía de Diseño
El diseño debe comunicar **confianza + emoción de fan + urgencia de compra**. Estética: **K-pop luxury dark** — fondo oscuro profundo (no negro puro), acentos en dorado/champagne y púrpura eléctrico, tipografía con personalidad.

### Paleta de Colores (CSS Variables)
```css
:root {
  --bg-primary: #0A0A0F;       /* Fondo principal casi negro */
  --bg-card: #12121A;          /* Cards y secciones */
  --bg-elevated: #1A1A26;      /* Elementos elevados */
  --accent-gold: #C9A96E;      /* Dorado champagne — precios, CTAs */
  --accent-purple: #7B3FE4;    /* Púrpura eléctrico — badges, urgencia */
  --accent-pink: #FF6B9D;      /* Rosa BTS — detalles decorativos */
  --text-primary: #F0EEF8;     /* Texto principal */
  --text-secondary: #8A88A0;   /* Texto secundario */
  --text-muted: #4A4860;       /* Texto desactivado */
  --border: #252535;           /* Bordes sutiles */
  --success: #4ADE80;          /* Confirmaciones */
  --warning: #F59E0B;          /* Advertencias */
}
```

### Tipografía (Google Fonts — importar vía `next/font`)
- **Display (títulos grandes):** `Cinzel Decorative` — elegancia dramática para el nombre del producto
- **Headlines:** `Sora` — moderno, legible, personalidad tech-premium
- **Body:** `Nunito` — amigable, redondo, fácil de leer en móvil
- **Monospace (precios):** `Space Mono` — los precios en USD deben verse como datos precisos

### Home Page (`/`)

**Sección Hero:**
- Fondo: imagen del Army Bomb VER.4 con overlay oscuro + efecto de partículas brillantes (CSS puro o Lottie ligero)
- Título H1: `"ARMY BOMB VER.4"` en Cinzel Decorative, tamaño enorme
- Subtítulo: `"Ya disponible. Compra gestionada a Latinoamérica."` 
- **Selector de País:** 4 cards grandes con bandera emoji + nombre del país + botón "Quiero el mío →" en dorado. Diseño de grid 2x2 en mobile, fila en desktop
- Badge de urgencia: `"Preventa activa — Envío Jun. 2026"` en púrpura parpadeante

**Sección de Reviews (Home):**
- Headline: `"Lo que dicen nuestras ARMY"` 
- Rating general: `⭐⭐⭐⭐⭐ 4.9/5` en grande, con contador `"47 reseñas verificadas"`
- Grid de cards de reseñas (ver especificación abajo)

**Footer:** (ver sección específica)

### Páginas de País (`/[país]`)

**Layout:** Single page con scroll vertical, secciones bien diferenciadas por separadores sutiles.

**Sección 1 — Hero del Producto:**
- Imagen del producto a la izquierda (grande), información a la derecha
- H1: `"Army Bomb BTS Ver.4 — Envío a [País]"` 
- Precio destacado: `"Desde $99 USD"` en Space Mono + dorado
- Botón CTA principal: `"AGREGAR AL CARRITO"` — grande, dorado, con micro-animación de shimmer al hover
- Badge: `"Servicio Personal Shopper ✓"` 

**Sección 2 — "Mejora tu experiencia" (Complementos):**
- Subtítulo motivacional: `"¿Lo quieres completo? Agrega los accesorios oficiales"`
- 3 cards horizontales (Cradle, Parts BTS, Parts ARMY) con imagen, descripción breve, precio y checkbox/botón de agregar
- Diseño que transmita que es una decisión inteligente agregarlos

**Sección 3 — ¿Cómo funciona? (3 pasos):**
- Timeline visual: `1. Nos encargas → 2. Compramos en Weverse → 3. Llega a tu puerta`
- Íconos grandes, texto conciso, confianza visual

**Sección 4 — Disclaimers y Condiciones (MUY VISUAL):**
- **NO usar texto plano.** Usar cards con íconos de alerta, colores diferenciados:
  - 🟡 Card amarilla: "Sistema de 2 pagos — qué pagas hoy y qué pagas después"
  - 🔴 Card roja suave: "Responsabilidad de aduanas — [País] — texto literal obligatorio"
  - 🔵 Card azul: "Fechas de entrega — Preventa jun. 2026"
  - ⚫ Card neutra: "Sin devoluciones ni reembolsos"
  - ✅ Card verde: "Servicio de Personal Shopper independiente"

**Sección 5 — Reseñas del País:**
- Misma estructura que home, con textos adaptados al país

### Cart Sidebar/Drawer
- Se desliza desde la derecha (animación smooth)
- Desglose claro:
  ```
  ─────────────────────────────
  🛒 TU PEDIDO
  ─────────────────────────────
  Army Bomb VER.4          $35.00
  Cradle (si agregado)     $22.00
  ─────────────────────────────
  Flete Internacional      $35.00
  Tarifa de Gestión        $39.00
  ─────────────────────────────
  TOTAL PARTE 1:          $99.00
  ─────────────────────────────
  ℹ️ El 2do pago se hace a DHL
     cuando el paquete llega.
  ─────────────────────────────
  [PROCEDER AL CHECKOUT →]
  ```
- Botón CTA en dorado, grande, accessible

### Formulario de Checkout
- **Multi-step visual** (3 pasos con progress bar):
  - Paso 1: Datos de envío
  - Paso 2: Cuenta Weverse
  - Paso 3: Resumen + confirmación de términos

- **Validación en tiempo real** con Zod:
  ```typescript
  // Regex que rechaza caracteres especiales (ñ, tildes, etc.)
  const internationalText = z.string()
    .regex(/^[a-zA-Z0-9\s,.\-#\/]+$/, 
      "⚠️ Weverse no permite tildes ni 'ñ'. Escribe en formato internacional o tu pedido será cancelado.")
  ```

- **Diseño del formulario:**
  - Campos grandes, labels flotantes (floating labels)
  - Iconos dentro de los inputs (user, phone, map-pin)
  - Mensajes de error en rojo con ícono ⚠️, mensajes de éxito en verde con ✓
  - El campo de dirección tiene un tooltip/tooltip permanente con el warning de caracteres especiales

- **Sección Weverse:**
  - Tab "Tengo cuenta" → campos email + contraseña (con toggle show/hide)
  - Tab "No tengo cuenta" → checkbox + texto explicativo "Te crearemos una cuenta gratuita"
  - Nota de seguridad: `"🔒 Tus datos se envían directamente por WhatsApp a nuestro equipo. No almacenamos contraseñas."`

- **Checkbox obligatorio final:**
  ```
  ☑ He leído y acepto las condiciones de importación y el sistema de 2 pagos.
  ☑ Entiendo que soy responsable de pagar los aranceles de DHL en [País].
  ```

---

## PARTE 5 — RESEÑAS HARDCODEADAS (JSON por país)

Crear un archivo `data/reviews.ts` con reseñas **por país** que suenen completamente humanas, específicas y creíbles. **Cada página (home + 4 países) debe tener mínimo 8 reseñas.** El rating promedio debe ser **4.9 ⭐ (mínimo).**

Ejemplo del tipo de reseña requerida:
```typescript
export const reviews = {
  home: [
    {
      name: "Camila R.",
      country: "Chile",
      flag: "🇨🇱",
      rating: 5,
      date: "hace 3 días",
      text: "Demoré como 2 horas buscando cómo comprar el army bomb desde acá y di con este servicio. Todo clarísimo, me explicaron el proceso por WhatsApp al tiro. El 2do pago a DHL fue menos de lo que esperaba 🙌",
      verified: true
    },
    {
      name: "Valeria S.",
      country: "Perú",
      flag: "🇵🇪",
      rating: 5,
      date: "hace 1 semana",
      text: "Primera vez comprando algo de kpop en el extranjero y fue súper fácil. Me ayudaron con todo, incluso con los datos de envío porque no sabía que no se podían usar tildes jajaja. Muy recomendado!!",
      verified: true
    }
    // ... más
  ],
  peru: [ /* 8+ reseñas con menciones específicas de Lima, provincias peruanas */ ],
  chile: [ /* 8+ reseñas con menciones de Santiago, Valparaíso, etc. */ ],
  colombia: [ /* 8+ reseñas con menciones de Bogotá, Medellín, etc. */ ],
  argentina: [ /* 8+ reseñas con menciones de Buenos Aires, Córdoba, etc. */ ]
}
```

**El componente `<ReviewsSection />`** debe:
- Mostrar rating promedio grande con estrellas SVG (no emoji)
- Contador de reseñas
- Cards en carousel horizontal en mobile, grid en desktop
- Badge "Compra verificada ✓" en verde en cada reseña

---

## PARTE 6 — INTEGRACIÓN WHATSAPP (SERIALIZACIÓN DEL PEDIDO)

Al hacer clic en "Confirmar Pedido", ejecutar la función `buildWhatsAppMessage()`:

```typescript
function buildWhatsAppMessage(order: OrderData): string {
  const lines = [
    `🛒 *NUEVO PEDIDO — ${order.country.toUpperCase()}*`,
    `──────────────────────`,
    `📦 *PRODUCTOS:*`,
    `• Army Bomb VER.4: $35.00 USD`,
    order.cradle ? `• Cradle: $22.00 USD` : null,
    order.partsBts ? `• Parts BTS ver.: $13.00 USD` : null,
    order.partsArmy ? `• Parts ARMY ver.: $13.00 USD` : null,
    `──────────────────────`,
    `💰 *DESGLOSE DE PAGO:*`,
    `• Subtotal productos: $${order.productTotal}.00 USD`,
    `• Flete internacional: $49.50 USD`,
    `• Tarifa de gestión: $39.00 USD`,
    `• *TOTAL PARTE 1: $${order.totalPart1}.00 USD*`,
    `──────────────────────`,
    `📋 *DATOS DE ENVÍO:*`,
    `• Nombre: ${sanitize(order.firstName)} ${sanitize(order.lastName)}`,
    `• Teléfono: ${order.phone}`,
    `• Dirección: ${sanitize(order.address)}`,
    `• Ciudad: ${sanitize(order.city)}`,
    `• Estado/Prov: ${sanitize(order.state)}`,
    `• Código Postal: ${order.postalCode}`,
    `──────────────────────`,
    `🌐 *CUENTA WEVERSE:*`,
    order.hasAccount 
      ? `• Email: ${order.weverseEmail}\n• Password: ${order.weversePassword}`
      : `• Sin cuenta — CREAR CUENTA NUEVA`,
    `──────────────────────`,
    `✅ *CONFIRMACIONES DEL CLIENTE:*`,
    `• Acepta sistema 2 pagos: SÍ`,
    `• Acepta responsabilidad aduanas ${order.country}: SÍ`,
    `• Acepta sin devoluciones: SÍ`,
    `──────────────────────`,
    `🤖 armybombbts.com | Powered by Ravehub`
  ]

  const message = lines.filter(Boolean).join('\n')
  return `https://wa.me/51944784488?text=${encodeURIComponent(message)}`
}

// Sanitizador: elimina ñ, tildes y caracteres no-ASCII
function sanitize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // quita tildes
    .replace(/ñ/gi, 'n')              // reemplaza ñ
    .replace(/[^a-zA-Z0-9\s,.\-#\/]/g, '') // elimina resto especiales
}
```

---

## PARTE 7 — FOOTER (OBLIGATORIO)

El footer debe ser **visualmente rico pero compacto**, con:

```
[Logo Army Bomb BTS]     [Links: Peru | Chile | Colombia | Argentina]

⚠️ Aviso de Autonomía:
Operamos como una plataforma independiente de Personal Shopper para la 
adquisición de merchandising oficial, funcionando como una entidad ajena 
a las redes de distribuidores y organizadores oficiales.

Todo encargo aplica según nuestros [Términos y Condiciones]. Léelos aquí.

© 2026 SOMOS es un servicio independiente de gestión de compras 
operado por Ravehub.
```

- El link "Términos y Condiciones" apunta a `https://entradasbts.com/legal/terminos/`
- Diseño: texto pequeño, color muted, separador sutil arriba

---

## PARTE 8 — RESPONSIVE Y ACCESIBILIDAD

### Breakpoints
- **Mobile first** (320px — 767px): columna única, carrito como full-screen drawer, botones de país como lista vertical
- **Tablet** (768px — 1023px): grid 2 columnas para complementos
- **Desktop** (1024px+): layout completo con sidebar de carrito fijo

### Principios de No-Frustración
- Nunca mostrar errores de validación **antes** de que el usuario toque el campo
- El botón de WhatsApp siempre visible como CTA flotante en móvil
- Cargar la página completa en menos de 2s en 3G (optimizar imágenes)
- Animaciones desactivadas si `prefers-reduced-motion: reduce`
- Colores con ratio de contraste WCAG AA mínimo
- Todos los campos del formulario tienen `autocomplete` attributes correctos

---

## PARTE 9 — VARIABLES DE ENTORNO Y CONFIGURACIÓN

```env
# .env.local
NEXT_PUBLIC_WHATSAPP_NUMBER=51944784488
NEXT_PUBLIC_SITE_URL=https://armybombbts.com
NEXT_PUBLIC_TERMS_URL=https://entradasbts.com/legal/terminos/
```

---

## ENTREGABLES ESPERADOS

Genera el código completo y funcional de:

1. `next.config.ts` — configuración Edge + Cloudflare
2. `app/layout.tsx` — root layout con fuentes, metadata base y `<JsonLdOrganization />`
3. `app/page.tsx` — Home page con selector de país, hero y reviews
4. `app/[country]/layout.tsx` — layout dinámico con `generateMetadata` y JSON-LD completo
5. `app/[country]/page.tsx` — página de producto por país con carrito y formulario
6. `components/JsonLdProduct.tsx` — inyección de todos los schemas
7. `components/CartSidebar.tsx` — carrito con desglose completo
8. `components/CheckoutForm.tsx` — formulario multi-step con validación Zod
9. `components/ReviewsSection.tsx` — grid/carousel de reseñas con rating schema
10. `components/Footer.tsx` — footer con aviso legal
11. `data/reviews.ts` — banco de reseñas por país (mínimo 8 por ruta)
12. `lib/whatsapp.ts` — función `buildWhatsAppMessage()` + `sanitize()`
13. `app/sitemap.ts` — sitemap dinámico
14. `app/robots.ts` — robots.txt optimizado
15. `wrangler.toml` — configuración Cloudflare Pages

---

*Genera el código completo, sin omitir secciones. Cada archivo debe ser production-ready. Prioriza: correctitud técnica → SEO estructurado → experiencia de usuario → conversión.*

---

 