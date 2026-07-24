'use client'

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import type { CartItem, ProductType } from '../lib/types'
import { calculateOrderTotal, calculateSubtotal, COMMISSION_RATE, FIXED_COSTS, PRODUCT_PRICES } from '../lib/constants'

type CountryKey = 'peru' | 'chile' | 'colombia' | 'argentina'

type CartContextValue = {
  items: CartItem[]
  addItem: (item: CartItem, country?: CountryKey) => void
  removeItem: (id: string) => void
  clear: () => void
  productTotal: number
  subtotal: number
  totalPart1: number
  commission: number
  isOpen: boolean
  open: () => void
  close: () => void
  hasMainProduct: boolean
  complementaryOnlyTotal: number
  country: CountryKey
  setCountry: (country: CountryKey) => void
  getMaxQuantity: (productId: string, countryOverride?: CountryKey) => number
  updateQuantity: (id: string, quantity: number) => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

// Peru allows up to 3 main products, other countries only 1
const MAX_MAIN_QUANTITY_PERU = 3
const MAX_MAIN_QUANTITY_OTHER = 1

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [country, setCountryRaw] = useState<CountryKey>('peru')

  const [isOpen, setIsOpen] = useState(false)

  // When changing country, clamp army-bomb-v4 to the new max (1 for non-Peru)
  const setCountry = (newCountry: CountryKey) => {
    setCountryRaw(newCountry)
    if (newCountry !== 'peru') {
      setItems((prev) =>
        prev.map((it) =>
          it.id === 'army-bomb-v4' ? { ...it, quantity: Math.min(it.quantity, MAX_MAIN_QUANTITY_OTHER) } : it
        )
      )
    }
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart_items')
      if (raw) {
        setItems(JSON.parse(raw))
      }
    } catch {
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem('cart_items', JSON.stringify(items))
    } catch {
    }
  }, [hydrated, items])

  const getMaxQuantity = (productId: string, countryOverride?: CountryKey) => {
    const effectiveCountry = countryOverride ?? country
    if (productId === 'army-bomb-v4') {
      return effectiveCountry === 'peru' ? MAX_MAIN_QUANTITY_PERU : MAX_MAIN_QUANTITY_OTHER
    }
    return 1 // Complements always max 1
  }

  const addItem = (item: CartItem, itemCountry?: CountryKey) => {
    const targetCountry = itemCountry ?? country
    const maxQty = getMaxQuantity(item.id, targetCountry)
    
    setItems((prev) => {
      const found = prev.find((p) => p.id === item.id)
      if (found) {
        const newQuantity = Math.min(found.quantity + item.quantity, maxQty)
        if (newQuantity === found.quantity) {
          return prev // Already at max
        }
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: newQuantity } : p))
      }
      // New item - clamp initial quantity to the allowed max
      return [...prev, { ...item, quantity: Math.min(item.quantity, maxQty) }]
    })
    // Sync context country when called from a country page
    if (itemCountry && itemCountry !== country) {
      setCountry(itemCountry)
    }
    setIsOpen(true)
  }

  const updateQuantity = (id: string, quantity: number) => {
    const maxQty = getMaxQuantity(id)
    const clampedQuantity = Math.max(0, Math.min(quantity, maxQty))
    
    setItems((prev) => {
      if (clampedQuantity === 0) {
        return prev.filter((p) => p.id !== id)
      }
      return prev.map((p) => (p.id === id ? { ...p, quantity: clampedQuantity } : p))
    })
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }

  const clear = () => setItems([])

  const hasMainProduct = items.some((it) => it.id === 'army-bomb-v4')

  const productTotal = useMemo(() => {
    return items.reduce((s, it) => s + it.price * it.quantity, 0)
  }, [items])

  const subtotal = useMemo(() => calculateSubtotal(productTotal, country), [productTotal, country])

  const commission = useMemo(() => {
    if (country === 'peru') return 0
    return subtotal * COMMISSION_RATE
  }, [subtotal, country])
  
  const totalPart1 = useMemo(() => calculateOrderTotal(productTotal, country), [productTotal, country])

  const complementaryOnlyTotal = useMemo(() => {
    const complementTotal = items
      .filter((it) => it.type === 'complement')
      .reduce((s, it) => s + it.price * it.quantity, 0)
    return calculateOrderTotal(complementTotal, country)
  }, [items, country])

  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clear, productTotal, subtotal, totalPart1, commission, isOpen, open, close, hasMainProduct, complementaryOnlyTotal, country, setCountry, getMaxQuantity, updateQuantity }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCartContext = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be used within CartProvider')
  return ctx
}