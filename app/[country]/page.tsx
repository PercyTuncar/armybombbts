'use client'

import React from 'react'
import Image from 'next/image'
import { PRODUCT_PRICES, calculateOrderTotal, FIXED_COSTS } from '../../lib/constants'
import { useCart } from '../../hooks/useCart'
import ProductCard from '../../components/ProductCard'
import ReviewsSection from '../../components/ReviewsSection'
import Footer from '../../components/Footer'
import CartModal from '../../components/CartModal'
import JsonLdProduct from '../../components/JsonLdProduct'
import reviews from '../../data/reviews'
import { COUNTRY_CONFIG } from '../../lib/constants'
import DisclaimerBox from '../../components/DisclaimerBox'
import { ShieldCheck, Truck, Package, CalendarDays, Zap, Users } from 'lucide-react'

export default function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { addItem, open, items, productTotal, totalPart1, hasMainProduct, complementaryOnlyTotal, getMaxQuantity, setCountry } = useCart()
  const { country } = React.use(params)
  const cfg = COUNTRY_CONFIG[country] || { country: country }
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

  return (
    <main className="min-h-screen bg-gradient-to-b from-[color:var(--bg-primary)] to-black">
      <JsonLdProduct country={country} reviews={(reviews as any)[country] || reviews.peru} />
      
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
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                  Army Bomb BTS <span className="text-[color:var(--accent-gold)]">{cfg.country}</span>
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
                  <span>Flete internacional incluido</span>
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
                  <>
                    <span className="text-sm">✓ Agregado (Máx {maxQty})</span>
                  </>
                ) : isPeru && currentQty > 0 ? (
                  <>
                    <span>AGREGAR AL CARRITO</span>
                    <span className="bg-black/20 px-2 py-0.5 rounded text-sm font-mono">{currentQty} / {maxQty}</span>
                  </>
                ) : (
                  <>
                    AGREGAR AL CARRITO
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

     {/* Complementos Section */}
      <section className="py-16 px-6 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                {hasMainProduct 
                  ? '¿Lo quieres completo? Agrega los accesorios oficiales'
                  : '¿Prefieres solo accesorios? También puedes'
                }
              </h2>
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

      {/* Cómo funciona Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-12" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            ¿Cómo funciona?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Nos encargas', desc: 'Completa el formulario con tus datos y el producto deseado' },
              { step: '2', title: 'Compramos', desc: 'Gestionamos la compra en Weverse y coordinamos el envío' },
              { step: '3', title: 'Llega a tu puerta', desc: 'Recibe tu Army Bomb directamente en tu dirección' }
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

      {/* SEO content section — keywords long-tail localizadas */}
      <section className="py-16 px-6 bg-black/10">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Comprar <span className="text-[color:var(--accent-gold)]">Army Bomb BTS</span> en {cfg.country}
          </h2>
          <div className="space-y-4 text-[color:var(--text-secondary)] leading-relaxed">
            <p>
              ¿Buscas <strong className="text-[color:var(--text-primary)]">comprar el Army Bomb BTS Ver.4 en {cfg.country}</strong>?
              Nuestro servicio de Personal Shopper internacional gestiona toda la compra del Light Stick oficial de BTS desde Weverse,
              con entrega vía DHL Express a {cfg.cities && (cfg.cities as string[]).slice(0, 3).join(', ')} y todo el resto de {cfg.country}.
            </p>
            <p>
              El precio total de <strong className="text-[color:var(--accent-gold)]">${heroPrice.toFixed(2)} USD</strong> incluye el producto base <strong className="text-[color:var(--accent-gold)]">{cfg.basePrice}</strong>,
              flete internacional desde Corea del Sur ({shippingAmount}), tarifa de gestión profesional ({serviceFeeAmount}) y comisión de pasarela ({commissionLabel}).
              Más de <strong>{reviews[(country as keyof typeof reviews)]?.length || reviews.peru.length} ARMY de {cfg.country}</strong> ya han confiado en nuestro servicio con calificación promedio de 4.9/5.
            </p>
            <h3 className="text-xl font-bold mt-8 text-[color:var(--text-primary)]">
              Envío del Army Bomb BTS a {cfg.country}
            </h3>
            <p>
              Realizamos envíos a las principales ciudades de {cfg.country}:{' '}
              {cfg.cities && (cfg.cities as string[]).map((city: string, idx: number) => (
                <React.Fragment key={city}>
                  <strong className="text-[color:var(--text-primary)]">{city}</strong>
                  {idx < (cfg.cities as string[]).length - 1 ? ', ' : ' '}
                </React.Fragment>
              ))}
              y todas las regiones del país. El paquete viaja con tracking DHL desde Seúl hasta tu domicilio.
            </p>
            <h3 className="text-xl font-bold mt-8 text-[color:var(--text-primary)]">
              Precio Army Bomb BTS Ver.4 en {cfg.country}
            </h3>
<p>
               El <strong className="text-[color:var(--text-primary)]">precio del Army Bomb BTS en {cfg.country}</strong> es de
               {' '}<strong className="text-[color:var(--accent-gold)]">${heroPrice.toFixed(2)} USD</strong> total (~ equivalente local según tipo de cambio del día).
               Este precio incluye: Light Stick oficial Ver.4 ({cfg.basePrice}), flete internacional DHL ({shippingAmount}), tarifa de gestión Personal Shopper ({serviceFeeAmount}) y comisión de pasarela ({commissionLabel}).
               Sin sorpresas ni cargos ocultos.
             </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <ReviewsSection reviews={(reviews as any)[country] || reviews.peru} />
        </div>
      </section>

      <Footer />

      <CartModal />
    </main>
  )
}