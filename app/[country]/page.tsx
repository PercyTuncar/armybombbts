'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PRODUCT_PRICES, calculateOrderTotal, FIXED_COSTS, COUNTRY_CONFIG } from '../../lib/constants'
import { COUNTRY_CONTENT } from '../../lib/country-content'
import { useCart } from '../../hooks/useCart'
import ProductCard from '../../components/ProductCard'
import ReviewsSection from '../../components/ReviewsSection'
import FAQSection from '../../components/FAQSection'
import Footer from '../../components/Footer'
import CartModal from '../../components/CartModal'
import JsonLdProduct from '../../components/JsonLdProduct'
import reviews from '../../data/reviews'
import DisclaimerBox from '../../components/DisclaimerBox'
import { ShieldCheck, Truck, Package, Zap, Landmark, ArrowRight } from 'lucide-react'

export default function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { addItem, open, items, productTotal, totalPart1, hasMainProduct, complementaryOnlyTotal, getMaxQuantity, setCountry } = useCart()
  const { country } = React.use(params)
  const cfg = COUNTRY_CONFIG[country] || { country: country }
  const content = COUNTRY_CONTENT[country] || COUNTRY_CONTENT.peru
  const urlCountry = country as 'peru' | 'chile' | 'colombia' | 'argentina'

  // Sync context country to the URL's country on mount / navigation
  React.useEffect(() => {
    setCountry(urlCountry)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCountry])

  const maxQty = getMaxQuantity('army-bomb-v4', urlCountry)
  const currentQty = items.find(it => it.id === 'army-bomb-v4')?.quantity || 0
  const isAtMax = currentQty >= maxQty
  const isPeru = country === 'peru'

  const addArmyBomb = () => {
    addItem({ id: 'army-bomb-v4', name: 'Army Bomb VER.4', price: PRODUCT_PRICES.armyBomb, quantity: 1, type: 'main' }, urlCountry)
    open()
  }

  const hasOnlyComplements = !hasMainProduct && items.length > 0
  const heroPrice = isPeru
    ? PRODUCT_PRICES.armyBomb
    : calculateOrderTotal(PRODUCT_PRICES.armyBomb, country)
  const displayTotal = hasOnlyComplements ? complementaryOnlyTotal : totalPart1
  const shippingAmount = isPeru ? '$0.00 USD' : '$69.50 USD'
  const serviceFeeAmount = isPeru ? '$0.00 USD' : '$15.00 USD'
  const commissionLabel = isPeru ? '0%' : '5%'
  const countryReviews = (reviews as any)[country] || reviews.peru
  const cities = (cfg.cities as string[]) || []

  const otherCountries = Object.entries(COUNTRY_CONFIG).filter(([key]) => key !== country)

  return (
    <main className="min-h-screen bg-gradient-to-b from-[color:var(--bg-primary)] to-black">
      <JsonLdProduct country={country} reviews={countryReviews} />
      
      {/* Hero Product Section */}
      <section className="relative py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[color:var(--accent-purple)]/20 to-[color:var(--accent-pink)]/20 rounded-full blur-3xl opacity-30" />
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-[color:var(--border)]">
                <Image 
                  src="/images/army-bomb-ver4.jpg" 
                  alt={`Army Bomb Ver.4 ${cfg.country}`} 
                  fill 
                  className="object-cover" 
                  priority
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                  Army Bomb BTS Ver.4 en <span className="text-[color:var(--accent-gold)]">{cfg.country}</span> — Comprar desde {cfg.basePrice}
                </h1>
                <p className="mt-3 text-lg sm:text-xl text-[color:var(--text-secondary)]">
                  Light Stick Oficial Ver.4 — Envío a {cfg.country}
                </p>

                <div className="mt-4 flex items-center gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Servicio Personal Shopper ✓</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-4xl md:text-5xl font-bold text-[color:var(--accent-gold)]" style={{ fontFamily: 'var(--font-space), monospace' }}>
                  ${heroPrice.toFixed(2)} USD
                </div>
                
                <p className="text-sm text-[color:var(--text-secondary)]">
                  {hasOnlyComplements
                    ? 'Total con flete y gestión incluidos'
                    : isPeru
                      ? 'Total del Army Bomb con gestión incluida'
                      : 'Total con Army Bomb + flete internacional + tarifa de gestión incluidos'
                  }
                </p>
                
                <div className="flex items-center gap-3 text-sm text-[color:var(--text-secondary)]">
                  <Truck className="w-4 h-4 text-[color:var(--accent-purple)]" />
                  <span>{content.transitText}</span>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-[color:var(--text-secondary)]">
                  <Zap className="w-4 h-4 text-[color:var(--accent-pink)]" />
                  <span>Entrega Junio - Julio 2026</span>
                </div>
              </div>

              <button 
                onClick={addArmyBomb}
                disabled={isAtMax}
                className={`shimmer-gold text-black font-bold py-4 px-8 rounded-2xl text-lg transition transform hover:scale-105 active:scale-95 inline-flex items-center gap-2 ${
                  isAtMax ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Package className="w-5 h-5" />
                {isAtMax ? (
                  <span className="text-sm">✓ Agregado (Máx {maxQty})</span>
                ) : isPeru && currentQty > 0 ? (
                  <>
                    <span>AGREGAR AL CARRITO</span>
                    <span className="bg-black/20 px-2 py-0.5 rounded text-sm font-mono">{currentQty} / {maxQty}</span>
                  </>
                ) : (
                  <>AGREGAR AL CARRITO</>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Qué es el Army Bomb? */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            ¿Qué es el Army Bomb BTS Ver.4 y por qué comprarlo con Personal Shopper?
          </h2>
          <div className="space-y-4 text-[color:var(--text-secondary)] leading-relaxed">
            <p>
              El <strong className="text-[color:var(--text-primary)]">Army Bomb BTS Ver.4</strong> es el Light Stick oficial de la cuarta generación de BTS,
              fabricado por HYBE Corporation y vendido exclusivamente a través de Weverse Shop. En {cfg.country} no existe una tienda oficial local,
              por lo que la única forma de conseguirlo de forma legítima es comprándolo directamente en Weverse desde Corea del Sur.
            </p>
            <p>
              Aquí es donde entra nuestro <strong className="text-[color:var(--text-primary)]">servicio de Personal Shopper</strong>: gestionamos la compra en Weverse
              a tu nombre (o creamos una cuenta nueva si no tienes), coordinamos el envío internacional vía DHL Express hasta {cfg.country} y te acompañamos durante
              todo el proceso, incluyendo la gestión aduanera ante {content.customsAgency}.
            </p>
          </div>
        </div>
      </section>

      {/* Precio */}
      <section className="py-16 px-6 bg-black/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Precio del Army Bomb BTS en {cfg.country} en 2026
          </h2>
          <div className="space-y-4 text-[color:var(--text-secondary)] leading-relaxed">
            <p>
              El <strong className="text-[color:var(--text-primary)]">precio del Army Bomb BTS en {cfg.country}</strong> es de
              {' '}<strong className="text-[color:var(--accent-gold)]">${heroPrice.toFixed(2)} USD</strong> total (equivalente aproximado en moneda local según el tipo de cambio del día).
              Más de <strong>{countryReviews.length} ARMY de {cfg.country}</strong> ya han confiado en nuestro servicio con calificación promedio de 4.9/5.
            </p>

            <h3 className="text-xl font-bold mt-8 text-[color:var(--text-primary)]">
              Qué incluye el precio (producto + flete + gestión + comisión)
            </h3>
            <p>
              Este precio incluye: Light Stick oficial Ver.4 ($205.50 USD), flete internacional DHL ({shippingAmount}), tarifa de gestión Personal Shopper ({serviceFeeAmount})
              y comisión de pasarela ({commissionLabel}). Sin sorpresas ni cargos ocultos en esta primera parte del pago; el segundo pago corresponde a los impuestos
              locales de {content.customsAgency} que se detallan más abajo.
            </p>

            <h3 className="text-xl font-bold mt-8 text-[color:var(--text-primary)]">
              Accesorios opcionales: Cradle, Parts BTS, Parts ARMY
            </h3>
            <p>
              Puedes complementar tu pedido con el <strong className="text-[color:var(--text-primary)]">Cradle</strong> (soporte oficial, $22 USD),
              {' '}<strong className="text-[color:var(--text-primary)]">Parts BTS ver.</strong> ($13 USD) o <strong className="text-[color:var(--text-primary)]">Parts ARMY ver.</strong> ($13 USD).
              Todos se envían en el mismo paquete que el Army Bomb, sin costo extra de gestión.
            </p>
          </div>
        </div>
      </section>

      {/* Complementos Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                {hasMainProduct 
                  ? '¿Lo quieres completo? Agrega los accesorios oficiales'
                  : '¿Prefieres solo accesorios? También puedes'
                }
              </h3>
              <p className="mt-2 text-[color:var(--text-secondary)] max-w-2xl">
                {hasMainProduct 
                  ? 'Maximiza tu experiencia ARMY con estos complementos diseñados especialmente para el VER.4'
                  : 'Los accesorios funcionan con Army Bombs anteriores o puedes comprarlos por separado con el mismo servicio de importación'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <ProductCard 
                id="cradle" 
                name="Cradle (soporte)" 
                price={PRODUCT_PRICES.cradle} 
                description="Soporte oficial para exhibir tu Army Bomb con estilo"
                image="/images/cradle.jpg"
                isComplement
                badgeText="93% lo agregan"
              />
              <ProductCard
                id="parts-bts"
                name="Parts - BTS ver."
                price={PRODUCT_PRICES.partsBts}
                description="Accesorios exclusivos del integrante"
                image="/images/parts-bts.jpg"
                isComplement
                badgeText="Recomendado"
              />
              <ProductCard
                id="parts-army"
                name="Parts - ARMY ver."
                price={PRODUCT_PRICES.partsArmy}
                description="Detalles para los verdaderos fans"
                image="/images/parts-army.jpg"
                isComplement
                badgeText="Pack completo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cómo comprar Section */}
      <section className="py-16 px-6 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Cómo comprar el Army Bomb BTS desde {cfg.country} (paso a paso)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              { step: '1', title: 'Encargo y datos de envío', desc: `Completa el formulario con tus datos de envío en ${cfg.country} y el producto deseado.` },
              { step: '2', title: 'Compra y gestión en Weverse', desc: 'Gestionamos la compra en Weverse a tu nombre (o creamos una cuenta nueva) y confirmamos el pedido.' },
              { step: '3', title: `Envío internacional y aduana en ${cfg.country}`, desc: `Coordinamos el envío vía DHL Express y te acompañamos en el proceso ante ${content.customsAgency}.` }
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-2xl bg-gradient-to-b from-[color:var(--bg-card)] to-[color:var(--bg-elevated)] border border-[color:var(--border)]">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[color:var(--accent-gold)] rounded-2xl flex items-center justify-center text-black font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[color:var(--accent-gold)]">{item.title}</h3>
                <p className="mt-2 text-[color:var(--text-secondary)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DisclaimerBox country={country} />

      {/* Envío Section */}
      <section className="py-16 px-6 bg-black/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Envío a {cities.slice(0, 3).join(', ')} y el resto de {cfg.country}
          </h2>
          <div className="space-y-4 text-[color:var(--text-secondary)] leading-relaxed">
            <p>
              Realizamos envíos a las principales ciudades de {cfg.country}:{' '}
              {cities.map((city: string, idx: number) => (
                <React.Fragment key={city}>
                  <strong className="text-[color:var(--text-primary)]">{city}</strong>
                  {idx < cities.length - 1 ? ', ' : ' '}
                </React.Fragment>
              ))}
              y todas las regiones del país. El paquete viaja con tracking DHL Express desde Seúl hasta tu domicilio.
            </p>
            <p>
              <strong className="text-[color:var(--text-primary)]">Tiempo de tránsito estimado:</strong> {content.transitText}
            </p>
          </div>
        </div>
      </section>

      {/* Aduana e impuestos Section — contenido único por país */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <Landmark className="w-7 h-7 text-[color:var(--accent-gold)]" />
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
              Aduana e impuestos en {cfg.country}: lo que debes saber
            </h2>
          </div>
          <div className="p-6 rounded-2xl bg-[color:var(--bg-card)] border border-[color:var(--border)] space-y-4">
            <p className="text-[color:var(--text-secondary)] leading-relaxed">
              {content.customsText}
            </p>
            <p className="text-xs text-[color:var(--text-muted)]">
              Organismo regulador: <strong className="text-[color:var(--text-secondary)]">{content.customsAgency}</strong> · Última verificación: julio 2026.
              Las normas aduaneras pueden cambiar; te confirmamos el cálculo vigente antes de tu compra.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-6 bg-black/10">
        <div className="container mx-auto max-w-6xl">
          <ReviewsSection reviews={countryReviews} title={`Opiniones de ARMY en ${cfg.country}`} />
        </div>
      </section>

      {/* FAQ Section — visible en el DOM, coincide con el FAQPage JSON-LD */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <FAQSection
            title={`Preguntas frecuentes sobre comprar Army Bomb BTS en ${cfg.country}`}
            items={[...content.exclusiveFAQ, ...(content.commonFAQ || [])]}
          />
        </div>
      </section>

      {/* Sobre nuestro servicio */}
      <section className="py-16 px-6 bg-black/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Sobre nuestro servicio de Personal Shopper
          </h2>
          <div className="space-y-4 text-[color:var(--text-secondary)] leading-relaxed">
            <p>
              Operamos como una plataforma independiente de Personal Shopper, ajena a las redes de distribuidores y organizadores oficiales de BTS/HYBE.
              Coordinamos cada encargo por WhatsApp, con seguimiento en cada etapa: confirmación de compra en Weverse, envío vía DHL Express y entrega
              final en tu domicilio en {cfg.country}.
            </p>
            <p>
              Consulta nuestros{' '}
              <Link href="/legal/terminos" className="underline text-[color:var(--accent-gold)] hover:text-[color:var(--accent-pink)]">
                Términos y Condiciones
              </Link>{' '}
              y nuestra{' '}
              <Link href="/legal/devoluciones" className="underline text-[color:var(--accent-gold)] hover:text-[color:var(--accent-pink)]">
                Política de Devoluciones
              </Link>{' '}
              antes de confirmar tu pedido.
            </p>
          </div>

          {/* Enlazado interno hacia otros países */}
          <div className="mt-10 pt-8 border-t border-[color:var(--border)]/50">
            <h3 className="text-sm uppercase tracking-wide text-[color:var(--text-secondary)] mb-4">
              ¿Compras desde otro país?
            </h3>
            <div className="flex flex-wrap gap-3">
              {otherCountries.map(([key, otherCfg]) => (
                <Link
                  key={key}
                  href={`/${key}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[color:var(--bg-card)] border border-[color:var(--border)] text-sm text-[color:var(--text-secondary)] hover:border-[color:var(--accent-gold)] hover:text-[color:var(--accent-gold)] transition-colors"
                >
                  <span>{otherCfg.flag}</span>
                  <span>Ver precio y envío a {otherCfg.country}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <CartModal />
    </main>
  )
}
