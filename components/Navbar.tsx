'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X, Sparkles, ShieldCheck, ShoppingCart } from 'lucide-react'
import { useCart } from '../hooks/useCart'

const navItems = [
  { href: '/peru', label: 'Perú' },
  { href: '/chile', label: 'Chile' },
  { href: '/colombia', label: 'Colombia' },
  { href: '/argentina', label: 'Argentina' }
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const { items, open } = useCart()

  useEffect(() => {
    setHasMounted(true)
  }, [])

  const itemCount = hasMounted ? items.reduce((sum, it) => sum + it.quantity, 0) : 0

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)]/50 bg-[color:var(--bg-primary)]/95 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[color:var(--accent-gold)] to-[color:var(--accent-purple)] shadow-lg shadow-[rgba(201,169,110,0.25)]">
            <Sparkles className="h-6 w-6 text-black" />
          </div>
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.35em] bg-gradient-to-r from-[color:var(--accent-gold)] via-[color:var(--accent-pink)] to-[color:var(--accent-purple)] bg-clip-text text-transparent">
              LIGHTSTICK BTS VER.4
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[color:var(--text-secondary)] transition hover:text-[color:var(--accent-gold)] hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--bg-card)] px-3 py-2 text-sm text-[color:var(--text-secondary)] lg:inline-flex">
            <ShieldCheck className="h-4 w-4 text-[color:var(--accent-purple)]" />
            100% Seguro
          </span>

          {/* Carrito con contador */}
          <button
            onClick={() => open()}
            aria-label={`Ver carrito (${itemCount} productos)`}
            className="relative inline-flex items-center justify-center rounded-full bg-[color:var(--bg-card)] border border-[color:var(--border)] h-11 w-11 transition hover:border-[color:var(--accent-gold)]"
          >
            <ShoppingCart className="h-5 w-5 text-[color:var(--text-secondary)]" />

            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[color:var(--accent-purple)] text-[10px] font-bold text-white px-1">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] text-[color:var(--text-secondary)] transition hover:border-[color:var(--accent-gold)] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[color:var(--border)]/50 bg-[color:var(--bg-primary)]/98 lg:hidden">
          <div className="container mx-auto flex flex-col gap-3 px-6 py-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] px-4 py-3 text-sm font-medium text-[color:var(--text-primary)] transition hover:border-[color:var(--accent-gold)] hover:text-[color:var(--accent-gold)]"
              >
                {item.label}
              </Link>
            ))}

            {/* Carrito en menú móvil */}
            <button
              onClick={() => {
                setMenuOpen(false)
                open()
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] px-4 py-3 text-sm font-medium text-[color:var(--text-primary)] transition hover:border-[color:var(--accent-gold)]"
            >
              <ShoppingCart className="h-5 w-5" />
              Ver Carrito
              {itemCount > 0 && (
                <span className="ml-auto rounded-full bg-[color:var(--accent-purple)] px-2 py-0.5 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}