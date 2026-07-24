'use client'

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import type { CartItem, ProductType } from '../lib/types'
import { calculateOrderTotal, calculateSubtotal, COMMISSION_RATE, FIXED_COSTS, PRODUCT_PRICES } from '../lib/constants'

type CartContextValue = {
  items: CartItem[]
  addItem: (item: CartItem) => void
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
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  const [isOpen, setIsOpen] = useState(false)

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

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === item.id)
      if (found) {
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p))
      }
      return [...prev, item]
    })
    setIsOpen(true)
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }

  const clear = () => setItems([])

  const hasMainProduct = items.some((it) => it.id === 'army-bomb-v4')

  const productTotal = useMemo(() => {
    return items.reduce((s, it) => s + it.price * it.quantity, 0)
  }, [items])

  const subtotal = useMemo(() => calculateSubtotal(productTotal, 'peru'), [productTotal])

  const commission = useMemo(() => 0, [])
  const totalPart1 = useMemo(() => calculateOrderTotal(productTotal, 'peru'), [productTotal])

  const complementaryOnlyTotal = useMemo(() => {
    const complementTotal = items
      .filter((it) => it.type === 'complement')
      .reduce((s, it) => s + it.price * it.quantity, 0)
    return calculateOrderTotal(complementTotal, 'peru')
  }, [items])

  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clear, productTotal, subtotal, totalPart1, commission, isOpen, open, close, hasMainProduct, complementaryOnlyTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCartContext = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be used within CartProvider')
  return ctx
}