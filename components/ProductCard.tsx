'use client'

import React from 'react'
import Image from 'next/image'
import { useCart } from '../hooks/useCart'
import { Plus } from 'lucide-react'
import type { ProductType } from '../lib/types'

export default function ProductCard({ 
  id, 
  name, 
  price, 
  description, 
  image,
  isComplement = false,
  badgeText
}: { 
  id: string
  name: string 
  price: number 
  description?: string
  image?: string
  isComplement?: boolean
  badgeText?: string
}) {
  const { addItem, items, open } = useCart()
  const isInCart = items.some(item => item.id === id)
  
  const onAdd = () => {
    const type: ProductType = isComplement ? 'complement' : 'main'
    addItem({ id, name, price, quantity: 1, type })
    open()
  }

  return (
    <div className="group rounded-2xl border border-[color:var(--border)] bg-gradient-to-b from-[color:var(--bg-card)] to-[color:var(--bg-elevated)] p-5 transition-all duration-300 card-hover relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--accent-purple)]/5 to-[color:var(--accent-pink)]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {image && (
          <div className="relative aspect-square rounded-xl overflow-hidden bg-[color:var(--bg-primary)]">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {badgeText && (
              <div className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-pink)] text-white shadow-lg shadow-[color:var(--accent-purple)]/40 backdrop-blur-sm border border-white/10">
                {badgeText}
              </div>
            )}
          </div>
        )}
        
        <div>
          <h3 className="font-semibold text-lg text-[color:var(--text-primary)]">{name}</h3>
          {description && (
            <p className="mt-1 text-sm text-[color:var(--text-secondary)]">{description}</p>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-[color:var(--border)]/50">
          {isInCart ? (
            <div className="text-2xl font-bold text-[color:var(--success)]" style={{ fontFamily: 'var(--font-space), monospace' }}>
              ✓ Agregado
            </div>
          ) : (
            <div>
              <div className="text-2xl font-bold text-[color:var(--accent-gold)]" style={{ fontFamily: 'var(--font-space), monospace' }}>
                ${price.toFixed(2)} USD
              </div>
              {isComplement && (
                <div className="text-xs text-[color:var(--text-secondary)] mt-1">
                  + $92.93 USD (flete, gestión y 5% comisión)
                </div>
              )}
            </div>
          )}
          
          <button 
            onClick={onAdd} 
            disabled={isInCart}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
              isInCart 
                ? 'bg-[color:var(--success)]/20 text-[color:var(--success)] cursor-not-allowed' 
                : 'bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-pink)] text-white hover:scale-105 active:scale-95 shimmer-gold'
            }`}
          >
            {isInCart ? (
              <span className="text-xs">✓ Agregado</span>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>{isComplement ? 'Agregar' : 'Reservar'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}