'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useCart } from '../hooks/useCart'
import { FIXED_COSTS, PRODUCT_PRICES } from '../lib/constants'
import { buildWhatsAppMessage } from '../lib/whatsapp'
import type { CountryKey, ProductType } from '../lib/types'
import {
  X, ShoppingCart, Package, Truck, CreditCard, ArrowRight, Sparkles,
  Plus, Check, ArrowLeft, Gift, User, Phone, MapPin, Mail, Lock,
  CheckCircle2, AlertCircle, Send, Minus, Plus as PlusIcon
} from 'lucide-react'
type ModalStep = 'cart' | 'complements' | 'shipping' | 'weverse' | 'confirm'

const COUNTRY_OPTIONS: Array<{ value: CountryKey; label: string }> = [
  { value: 'peru', label: 'Perú' },
  { value: 'chile', label: 'Chile' },
  { value: 'colombia', label: 'Colombia' },
  { value: 'argentina', label: 'Argentina' }
]

const COMPLEMENT_PRODUCTS = [
  {
    id: 'cradle',
    name: 'Cradle (soporte)',
    price: PRODUCT_PRICES.cradle,
    description: 'Soporte oficial para exhibir tu Army Bomb con estilo',
    image: '/images/cradle.jpg',
    badge: '93% lo agregan'
  },
  {
    id: 'parts-bts',
    name: 'Parts - BTS ver.',
    price: PRODUCT_PRICES.partsBts,
    description: 'Accesorios exclusivos del integrante',
    image: '/images/parts-bts.jpg',
    badge: 'Recomendado'
  },
  {
    id: 'parts-army',
    name: 'Parts - ARMY ver.',
    price: PRODUCT_PRICES.partsArmy,
    description: 'Detalles para los verdaderos fans',
    image: '/images/parts-army.jpg',
    badge: 'Pack completo'
  }
]

// Validation schemas
const internationalText = z.string().regex(
  /^[a-zA-Z0-9\s,.\-\/#]+$/,
  "⚠️ Weverse no permite tildes ni 'ñ'. Escribe en formato internacional."
)

const ShippingSchema = z.object({
  firstName: internationalText.min(2, 'Ingresa tu nombre'),
  lastName: internationalText.min(2, 'Ingresa tu apellido'),
  phone: z.string().min(6, 'Ingresa un teléfono válido'),
  address: internationalText.min(5, 'Ingresa una dirección válida'),
  city: internationalText.min(2, 'Ingresa una ciudad válida'),
  state: internationalText.min(2, 'Ingresa el estado/provincia'),
  postalCode: z.string().min(3, 'Ingresa un código postal válido')
})

const WeverseSchema = z.object({
  hasAccount: z.boolean(),
  weverseEmail: z.string().email('Ingresa un email válido').optional().or(z.literal('')),
  weversePassword: z.string().min(6, 'Mínimo 6 caracteres').optional().or(z.literal(''))
}).superRefine((data, ctx) => {
  if (data.hasAccount && !data.weverseEmail) {
    ctx.addIssue({ path: ['weverseEmail'], code: z.ZodIssueCode.custom, message: 'Ingresa tu email Weverse' })
  }
  if (data.hasAccount && !data.weversePassword) {
    ctx.addIssue({ path: ['weversePassword'], code: z.ZodIssueCode.custom, message: 'Ingresa tu contraseña' })
  }
})

const ConfirmSchema = z.object({
  acceptTerms: z.literal(true, { errorMap: () => ({ message: 'Debes aceptar los términos' }) })
})

type ShippingForm = z.infer<typeof ShippingSchema>
type WeverseForm = z.infer<typeof WeverseSchema>
type ConfirmForm = z.infer<typeof ConfirmSchema>

export default function CartModal() {
  const {
    items, addItem, removeItem, productTotal,
    isOpen, close, hasMainProduct, clear,
    country, setCountry, getMaxQuantity, updateQuantity
  } = useCart()

  const [step, setStep] = useState<ModalStep>('cart')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const hasOnlyComplements = !hasMainProduct && items.length > 0
  const isPeru = country === 'peru'
  const selectedCountryLabel = COUNTRY_OPTIONS.find((option) => option.value === country)?.label ?? 'tu país'
  const shippingAmount = isPeru ? 0 : FIXED_COSTS.internationalShipping
  const serviceFeeAmount = isPeru ? 0 : FIXED_COSTS.serviceFee
  const subtotalBeforeCommission = productTotal + shippingAmount + serviceFeeAmount
  const commissionAmount = isPeru ? 0 : subtotalBeforeCommission * 0.05
  const displaySubtotal = subtotalBeforeCommission
  const displayTotal = subtotalBeforeCommission + commissionAmount
  const formatUsdAndPen = (amount: number) => {
    if (!isPeru) return `$${amount.toFixed(2)} USD`
    const penAmount = Math.round(amount * 3.4)
    return `$${amount.toFixed(2)} USD = S/ ${penAmount} PEN`
  }

  const shippingForm = useForm<ShippingForm>({
    resolver: zodResolver(ShippingSchema),
    mode: 'onChange'
  })
  const weverseForm = useForm<WeverseForm>({
    resolver: zodResolver(WeverseSchema),
    defaultValues: { hasAccount: false },
    mode: 'onChange'
  })
  const confirmForm = useForm<ConfirmForm>({
    resolver: zodResolver(ConfirmSchema),
    mode: 'onChange'
  })

  const hasAccount = weverseForm.watch('hasAccount')

  // Reset step when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('cart')
    }
  }, [isOpen])

  // Lock body scroll when modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const missingComplements = COMPLEMENT_PRODUCTS.filter(
    (p) => !items.some((it) => it.id === p.id)
  )

  const handleAddComplement = (product: typeof COMPLEMENT_PRODUCTS[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      type: 'complement' as ProductType
    })
  }

  const handleNext = () => {
    if (step === 'cart') {
      setStep('complements')
    } else if (step === 'complements') {
      setStep('shipping')
    }
  }

  const handleShippingNext = shippingForm.handleSubmit(() => {
    setStep(isPeru ? 'confirm' : 'weverse')
  })

  const handleWeverseNext = weverseForm.handleSubmit(() => {
    setStep('confirm')
  })

  const handleConfirm = confirmForm.handleSubmit(() => {
    setSubmitting(true)
    const shippingData = shippingForm.getValues()
    const weverseData = weverseForm.getValues()

    const itemsForMessage = items.map(it => ({
      id: it.id,
      name: it.name,
      price: it.price,
      quantity: it.quantity
    }))

    const order = {
      country: country,
      cradle: items.some((it) => it.id === 'cradle'),
      partsBts: items.some((it) => it.id === 'parts-bts'),
      partsArmy: items.some((it) => it.id === 'parts-army'),
      productTotal: parseFloat(productTotal.toFixed(2)),
      subtotal: parseFloat(displaySubtotal.toFixed(2)),
      totalPart1: parseFloat(displayTotal.toFixed(2)),
      commission: parseFloat(commissionAmount.toFixed(2)),
      firstName: shippingData.firstName,
      lastName: shippingData.lastName,
      phone: shippingData.phone,
      address: shippingData.address,
      city: shippingData.city,
      state: shippingData.state,
      postalCode: shippingData.postalCode,
      hasAccount: weverseData.hasAccount,
      weverseEmail: weverseData.weverseEmail,
      weversePassword: weverseData.weversePassword,
      items: itemsForMessage
    }

    const url = buildWhatsAppMessage(order as any)
    setTimeout(() => {
      window.location.href = url
    }, 500)
  })

  const handleBack = () => {
    if (step === 'complements') setStep('cart')
    else if (step === 'shipping') setStep('complements')
    else if (step === 'weverse') setStep('shipping')
    else if (step === 'confirm') setStep(isPeru ? 'shipping' : 'weverse')
  }

  if (!isOpen) return null

  // Step indicator data
  const steps: { key: ModalStep; label: string; short: string }[] = isPeru
    ? [
        { key: 'cart', label: 'Carrito', short: '1' },
        { key: 'complements', label: 'Complementos', short: '2' },
        { key: 'shipping', label: 'Envío', short: '3' },
        { key: 'confirm', label: 'Confirmar', short: '4' }
      ]
    : [
        { key: 'cart', label: 'Carrito', short: '1' },
        { key: 'complements', label: 'Complementos', short: '2' },
        { key: 'shipping', label: 'Envío', short: '3' },
        { key: 'weverse', label: 'Weverse', short: '4' },
        { key: 'confirm', label: 'Confirmar', short: '5' }
      ]
  const currentStepIndex = steps.findIndex((s) => s.key === step)

  const ErrorMsg = ({ message }: { message?: string }) =>
    message ? (
      <div className="flex items-start gap-1 mt-1 text-red-400 text-xs">
        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
        <span>{message}</span>
      </div>
    ) : null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={close}
      />

      {/* Modal Container */}
      <div className="relative w-full sm:max-w-2xl h-full sm:h-auto sm:max-h-[90vh] bg-[color:var(--bg-elevated)] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-[color:var(--border)]">
        {/* Header */}
        <div className="flex-shrink-0 border-b border-[color:var(--border)] bg-[color:var(--bg-card)]">
          <div className="flex items-center justify-between p-4 sm:p-6">
            <div className="flex items-center gap-3">
              {step !== 'cart' && (
                <button
                  onClick={handleBack}
                  className="p-1.5 rounded-lg hover:bg-[color:var(--bg-elevated)] transition-colors"
                  aria-label="Atrás"
                >
                  <ArrowLeft className="w-5 h-5 text-[color:var(--accent-gold)]" />
                </button>
              )}
              <div className="flex items-center gap-2">
                {step === 'cart' && <ShoppingCart className="w-5 h-5 text-[color:var(--accent-gold)]" />}
                {step === 'complements' && <Gift className="w-5 h-5 text-[color:var(--accent-gold)]" />}
                {step === 'shipping' && <MapPin className="w-5 h-5 text-[color:var(--accent-gold)]" />}
                {step === 'weverse' && <Mail className="w-5 h-5 text-[color:var(--accent-gold)]" />}
                {step === 'confirm' && <CheckCircle2 className="w-5 h-5 text-[color:var(--accent-gold)]" />}
                <h2 className="text-lg sm:text-xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                  {step === 'cart' && 'Tu Pedido'}
                  {step === 'complements' && 'Mejora tu Pedido'}
                  {step === 'shipping' && 'Datos de Envío'}
                  {step === 'weverse' && 'Cuenta Weverse'}
                  {step === 'confirm' && 'Confirmar Pedido'}
                </h2>
              </div>
            </div>
            <button
              onClick={close}
              aria-label="Cerrar"
              className="p-2 rounded-lg hover:bg-[color:var(--bg-elevated)] transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--text-secondary)]" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-4 sm:px-6 pb-4">
            <div className="flex items-center gap-1.5">
              {steps.map((s, idx) => (
                <div
                  key={s.key}
                  className={`flex-1 h-1 rounded-full transition-colors ${
                    idx <= currentStepIndex
                      ? 'bg-[color:var(--accent-gold)]'
                      : 'bg-[color:var(--bg-elevated)]'
                  }`}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] sm:text-xs text-[color:var(--text-secondary)]">
              {steps.map((s, idx) => (
                <span
                  key={s.key}
                  className={`${
                    idx === currentStepIndex
                      ? 'text-[color:var(--accent-gold)] font-bold'
                      : idx < currentStepIndex
                      ? 'text-[color:var(--success)]'
                      : ''
                  } hidden sm:inline`}
                >
                  {s.label}
                </span>
              ))}
              <span className="sm:hidden text-[color:var(--accent-gold)] font-bold">
                Paso {currentStepIndex + 1} de {steps.length}
              </span>
            </div>
          </div>
        </div>

        {/* Body — Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* STEP 1: CART */}
          {step === 'cart' && (
            <div className="p-4 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Package className="w-16 h-16 text-[color:var(--text-muted)] mb-4" />
                  <p className="text-[color:var(--text-secondary)]">No hay productos en el carrito</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {items.map((it) => {
                      const isMainProduct = it.id === 'army-bomb-v4'
                      const maxQty = isMainProduct ? getMaxQuantity(it.id) : 1
                      // Quantity selector (-/+) is only enabled for Peru's main product (max 3).
                      // Every other country/product is capped at 1 unit and cannot be incremented.
                      const showQtyControls = isMainProduct && isPeru
                      
                      return (
                        <div key={it.id} className="rounded-xl bg-[color:var(--bg-card)] p-3 sm:p-4 flex gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm sm:text-base">{it.name}</div>
                            <div className="text-xs sm:text-sm text-[color:var(--text-secondary)] mt-1">
                              {it.type === 'complement' ? 'Accesorio' : 'Producto'} · Cant: {it.quantity}
                            </div>
                            {isMainProduct && !isPeru && (
                              <div className="mt-1 inline-flex items-center gap-1 text-[10px] sm:text-xs text-[color:var(--text-secondary)] bg-[color:var(--bg-primary)]/60 border border-[color:var(--border)] rounded-full px-2 py-0.5">
                                Máximo 1 unidad por pedido en {selectedCountryLabel}
                              </div>
                            )}
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="font-mono text-sm sm:text-lg text-[color:var(--accent-gold)] font-bold">
                              ${(it.price * it.quantity).toFixed(2)}
                            </div>
                            {showQtyControls ? (
                              <div className="mt-2 flex items-center justify-end gap-2">
                                <button
                                  onClick={() => updateQuantity(it.id, it.quantity - 1)}
                                  disabled={it.quantity <= 1}
                                  className="w-8 h-8 rounded-lg bg-[color:var(--bg-primary)] border border-[color:var(--border)] text-[color:var(--text-primary)] hover:bg-[color:var(--accent-gold)] hover:border-[color:var(--accent-gold)] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                                  aria-label="Disminuir cantidad"
                                >
                                  <span className="text-lg font-bold">-</span>
                                </button>
                                <span className="w-10 text-center font-mono text-sm text-[color:var(--text-primary)]">{it.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(it.id, it.quantity + 1)}
                                  disabled={it.quantity >= maxQty}
                                  className="w-8 h-8 rounded-lg bg-[color:var(--bg-primary)] border border-[color:var(--border)] text-[color:var(--text-primary)] hover:bg-[color:var(--accent-gold)] hover:border-[color:var(--accent-gold)] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                                  aria-label="Aumentar cantidad"
                                >
                                  <span className="text-lg font-bold">+</span>
                                </button>
                                <span className="text-xs text-[color:var(--text-secondary)]">Máx: {maxQty}</span>
                              </div>
                            ) : isMainProduct ? (
                              <div className="mt-2 text-xs text-[color:var(--text-secondary)]">
                                Cantidad fija: 1
                              </div>
                            ) : null}
                            <button
                              onClick={() => removeItem(it.id)}
                              className="mt-1 text-xs text-[color:var(--text-secondary)] hover:text-red-400"
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>

<div className="rounded-xl bg-[color:var(--bg-card)] p-4 space-y-3 text-sm">
                     <div className="rounded-lg border border-[color:var(--border)] p-3">
                       <label className="block text-xs font-semibold uppercase tracking-wide text-[color:var(--text-secondary)] mb-2">
                         Selecciona tu país
                       </label>
<select
                          value={country}
                          onChange={(e) => setCountry(e.target.value as CountryKey)}
                          className="w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--bg-primary)]/60 px-3 py-2 text-sm text-[color:var(--text-primary)] focus:border-[color:var(--accent-gold)] focus:outline-none"
                        >
                         {COUNTRY_OPTIONS.map((option) => (
                           <option key={option.value} value={option.value}>
                             {option.label}
                           </option>
                         ))}
                       </select>
                       <p className="mt-2 text-xs text-[color:var(--text-secondary)]">
                         {isPeru
                           ? 'Para Perú, el total queda en $205.50 USD sin flete ni fee adicionales.'
                           : 'Para Chile, Colombia y Argentina se aplica flete, fee y comisión.'}
                       </p>
                     </div>
                     <div className="flex justify-between text-[color:var(--text-secondary)]">
                       <span>Subtotal productos</span>
                       <span className="font-mono">${productTotal.toFixed(2)}</span>
                     </div>
                     <div className={`flex justify-between ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                       <span className="flex items-center gap-1">
                         <Truck className="w-3 h-3" /> Flete Internacional
                       </span>
                       <span className="font-mono">${shippingAmount.toFixed(2)}</span>
                     </div>
                     <div className={`flex justify-between ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                       <span>FEE de Servicio</span>
                       <span className="font-mono">${serviceFeeAmount.toFixed(2)}</span>
                     </div>
                     <div className={`flex justify-between ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                       <span>Comisión pasarela (5%)</span>
                       <span className="font-mono">${commissionAmount.toFixed(2)}</span>
                     </div>
                     <div className="pt-2 border-t border-[color:var(--border)] flex justify-between font-bold">
                       <span>TOTAL</span>
                       <div className="text-right">
                         <div className="text-[color:var(--accent-gold)] font-mono text-lg">
                           {formatUsdAndPen(displayTotal)}
                         </div>
                       </div>
                     </div>
                   </div>
                </>
              )}
            </div>
          )}

          {/* STEP 2: COMPLEMENTS */}
          {step === 'complements' && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-r from-[color:var(--accent-purple)]/10 to-[color:var(--accent-pink)]/10 border border-[color:var(--accent-purple)]/20">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Sparkles className="w-5 h-5 text-[color:var(--accent-gold)] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base">¿Quieres mejorar tu pedido?</h3>
                    <p className="text-xs sm:text-sm text-[color:var(--text-secondary)] mt-1">
                      Estos accesorios oficiales se envían junto a tu pedido sin costo extra de gestión
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {COMPLEMENT_PRODUCTS.map((product) => (
                  <div
                    key={product.id}
                    className="relative rounded-xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-3 sm:p-4 transition-all"
                  >
                    <div className="absolute -top-2 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[color:var(--accent-pink)]/20 text-[color:var(--accent-pink)]">
                      Agotado
                    </div>
                    <div className="flex gap-3">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[color:var(--bg-primary)]">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm">{product.name}</h4>
                        <p className="text-xs text-[color:var(--text-secondary)] mt-0.5 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-mono text-sm sm:text-base font-bold text-[color:var(--accent-gold)]">
                            ${product.price.toFixed(2)}
                          </span>
                          <button
                            disabled
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[color:var(--border)] text-[color:var(--text-muted)] text-xs font-semibold cursor-not-allowed"
                          >
                            <Check className="w-3 h-3" /> Agotado
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 sm:p-4 rounded-xl bg-[color:var(--bg-card)]">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[color:var(--text-secondary)]">Total actualizado</span>
                  <span className="font-mono text-lg font-bold text-[color:var(--accent-gold)]">
                    ${displayTotal.toFixed(2)} USD
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SHIPPING */}
          {step === 'shipping' && (
            <div className="p-4 sm:p-6">
              <p className="text-sm text-[color:var(--text-secondary)] mb-4">
                ⚠️ Escribe sin tildes ni ñ — Weverse rechaza estos caracteres
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <User className="w-4 h-4 text-[color:var(--accent-gold)]" /> Nombre
                  </label>
                  <input
                    autoComplete="given-name"
                    placeholder="Maria"
                    {...shippingForm.register('firstName')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.firstName?.message} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <User className="w-4 h-4 text-[color:var(--accent-gold)]" /> Apellido
                  </label>
                  <input
                    autoComplete="family-name"
                    placeholder="Gonzalez"
                    {...shippingForm.register('lastName')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.lastName?.message} />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <Phone className="w-4 h-4 text-[color:var(--accent-gold)]" /> Teléfono (WhatsApp)
                  </label>
                  <input
                    autoComplete="tel"
                    placeholder="+51 987654321"
                    {...shippingForm.register('phone')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.phone?.message} />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <MapPin className="w-4 h-4 text-[color:var(--accent-gold)]" /> Dirección
                  </label>
                  <input
                    autoComplete="street-address"
                    placeholder="Av. Principal 123"
                    {...shippingForm.register('address')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.address?.message} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <MapPin className="w-4 h-4 text-[color:var(--accent-gold)]" /> Ciudad
                  </label>
                  <input
                    autoComplete="address-level2"
                    placeholder="Lima"
                    {...shippingForm.register('city')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.city?.message} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <MapPin className="w-4 h-4 text-[color:var(--accent-gold)]" /> Estado/Provincia
                  </label>
                  <input
                    autoComplete="address-level1"
                    placeholder="Lima"
                    {...shippingForm.register('state')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.state?.message} />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                    <MapPin className="w-4 h-4 text-[color:var(--accent-gold)]" /> Código Postal
                  </label>
                  <input
                    autoComplete="postal-code"
                    placeholder="15001"
                    {...shippingForm.register('postalCode')}
                    className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                  />
                  <ErrorMsg message={shippingForm.formState.errors.postalCode?.message} />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: WEVERSE */}
          {step === 'weverse' && (
            <div className="p-4 sm:p-6 space-y-4">
              <p className="text-sm text-[color:var(--text-secondary)]">
                Necesitamos saber si tienes cuenta en Weverse para gestionar tu compra
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => weverseForm.setValue('hasAccount', true, { shouldValidate: true })}
                  className={`px-3 sm:px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                    hasAccount
                      ? 'bg-[color:var(--accent-gold)] text-black'
                      : 'bg-[color:var(--bg-card)] text-[color:var(--text-secondary)] border border-[color:var(--border)]'
                  }`}
                >
                  Sí, tengo cuenta
                </button>
                <button
                  type="button"
                  onClick={() => weverseForm.setValue('hasAccount', false, { shouldValidate: true })}
                  className={`px-3 sm:px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                    !hasAccount
                      ? 'bg-[color:var(--accent-gold)] text-black'
                      : 'bg-[color:var(--bg-card)] text-[color:var(--text-secondary)] border border-[color:var(--border)]'
                  }`}
                >
                  No tengo cuenta
                </button>
              </div>

              {hasAccount ? (
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                      <Mail className="w-4 h-4 text-[color:var(--accent-gold)]" /> Email Weverse
                    </label>
                    <input
                      autoComplete="email"
                      type="email"
                      placeholder="tu@email.com"
                      {...weverseForm.register('weverseEmail')}
                      className="w-full p-2.5 sm:p-3 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                    />
                    <ErrorMsg message={weverseForm.formState.errors.weverseEmail?.message} />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                      <Lock className="w-4 h-4 text-[color:var(--accent-gold)]" /> Contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Mínimo 6 caracteres"
                        {...weverseForm.register('weversePassword')}
                        className="w-full p-2.5 sm:p-3 pr-16 rounded-xl bg-[color:var(--bg-primary)]/50 border border-[color:var(--border)] focus:border-[color:var(--accent-gold)] focus:outline-none text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[color:var(--text-secondary)] hover:text-[color:var(--accent-gold)]"
                      >
                        {showPassword ? 'Ocultar' : 'Ver'}
                      </button>
                    </div>
                    <ErrorMsg message={weverseForm.formState.errors.weversePassword?.message} />
                  </div>
                  <div className="p-3 rounded-xl bg-[color:var(--bg-primary)]/30 border border-[color:var(--border)]">
                    <p className="text-xs text-[color:var(--text-secondary)] flex items-start gap-2">
                      <Lock className="w-3.5 h-3.5 text-[color:var(--accent-purple)] flex-shrink-0 mt-0.5" />
                      Tus datos se envían cifrados por WhatsApp. No los almacenamos en servidores.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[color:var(--bg-card)] border border-[color:var(--border)]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[color:var(--success)] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Te crearemos una cuenta gratuita</p>
                      <p className="text-xs sm:text-sm text-[color:var(--text-secondary)] mt-1">
                        No te preocupes, nuestro equipo se encarga de crear una cuenta nueva en Weverse para gestionar tu compra. Puedes continuar con el siguiente paso.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: CONFIRM */}
          {step === 'confirm' && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="rounded-xl bg-[color:var(--bg-card)] border border-[color:var(--border)] p-4">
                <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[color:var(--accent-gold)]" /> Resumen Final
                </h3>
                <div className="space-y-2 text-sm">
                  {items.map((it) => (
                    <div key={it.id} className="flex justify-between py-1.5 border-b border-[color:var(--border)]/50">
                      <span className="text-[color:var(--text-secondary)]">{it.name}</span>
                      <span className="font-mono">${(it.price * it.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className={`flex justify-between py-1.5 border-b border-[color:var(--border)]/50 ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                    <span>Flete internacional</span>
                    <span className="font-mono">${shippingAmount.toFixed(2)}</span>
                  </div>
                  <div className={`flex justify-between py-1.5 border-b border-[color:var(--border)]/50 ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                    <span>FEE de servicio</span>
                    <span className="font-mono">${serviceFeeAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[color:var(--border)]/50">
                    <span className="text-[color:var(--text-secondary)]">Subtotal</span>
                    <span className="font-mono">${displaySubtotal.toFixed(2)}</span>
                  </div>
                  <div className={`flex justify-between py-1.5 border-b border-[color:var(--border)]/50 ${isPeru ? 'text-red-400 line-through' : 'text-[color:var(--text-secondary)]'}`}>
                    <span>Comisión pasarela (5%)</span>
                    <span className="font-mono">${commissionAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t-2 border-[color:var(--accent-gold)] font-bold">
                    <span>TOTAL A PAGAR</span>
                    <div className="text-right text-[color:var(--accent-gold)] font-mono text-lg">
                      {formatUsdAndPen(displayTotal)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[color:var(--bg-card)] border border-[color:var(--border)] p-4 space-y-2 text-sm">
                <h4 className="font-semibold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[color:var(--accent-gold)]" /> Envío a
                </h4>
                <div className="text-[color:var(--text-secondary)] text-xs sm:text-sm space-y-0.5">
                  <p>{shippingForm.getValues('firstName')} {shippingForm.getValues('lastName')}</p>
                  <p>{shippingForm.getValues('address')}</p>
                  <p>{shippingForm.getValues('city')}, {shippingForm.getValues('state')} {shippingForm.getValues('postalCode')}</p>
                  <p>{shippingForm.getValues('phone')}</p>
                </div>
              </div>

              <label className="flex gap-3 text-xs sm:text-sm cursor-pointer p-3 rounded-xl border border-[color:var(--border)] hover:bg-[color:var(--bg-card)] transition-colors">
                <input
                  type="checkbox"
                  {...confirmForm.register('acceptTerms')}
                  className="mt-0.5 w-4 h-4 flex-shrink-0 accent-[color:var(--accent-gold)]"
                />
                <span className="leading-relaxed">
                  {isPeru
                    ? 'Acepto los términos y condiciones detallados en entradasbts.com.'
                    : `Acepto las condiciones de importación, el sistema de 2 pagos, y soy responsable de los aranceles de DHL en ${selectedCountryLabel}.`}
                </span>
              </label>
              <ErrorMsg message={confirmForm.formState.errors.acceptTerms?.message} />

              <div className="p-3 rounded-xl bg-[color:var(--accent-purple)]/10 border border-[color:var(--accent-purple)]/20">
                <p className="text-xs text-[color:var(--accent-purple)] flex items-start gap-2">
                  <Send className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  Al confirmar, te enviaremos por WhatsApp el link de pago seguro para completar tu compra.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer — Sticky CTAs */}
        <div className="flex-shrink-0 border-t border-[color:var(--border)] bg-[color:var(--bg-card)] p-4 sm:p-6">
          {step === 'cart' && (
            <button
              onClick={handleNext}
              disabled={items.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[color:var(--accent-gold)] text-black font-bold text-base sm:text-lg hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed shimmer-gold"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {step === 'complements' && (
            <button
              onClick={handleNext}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[color:var(--accent-gold)] text-black font-bold text-base sm:text-lg hover:scale-[1.02] active:scale-95 transition-transform shimmer-gold"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {step === 'shipping' && (
            <button
              onClick={handleShippingNext}
              disabled={!shippingForm.formState.isValid}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[color:var(--accent-gold)] text-black font-bold text-base sm:text-lg hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed shimmer-gold"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {step === 'weverse' && (
            <button
              onClick={handleWeverseNext}
              disabled={hasAccount && !weverseForm.formState.isValid}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[color:var(--accent-gold)] text-black font-bold text-base sm:text-lg hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed shimmer-gold"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {step === 'confirm' && (
            <button
              onClick={handleConfirm}
              disabled={!confirmForm.formState.isValid || submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[color:var(--accent-gold)] to-yellow-500 text-black font-bold text-base sm:text-lg hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed shimmer-gold"
            >
              {submitting ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Realizar pedido y solicitar link de pago</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
