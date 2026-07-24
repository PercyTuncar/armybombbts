'use client'

import React from 'react'
import { Shield, FileText, Sparkles } from 'lucide-react'

const footerLinks = [
  { href: '/peru', label: 'Army Bomb BTS en Perú' },
  { href: '/chile', label: 'Army Bomb BTS en Chile' },
  { href: '/colombia', label: 'Army Bomb BTS en Colombia' },
  { href: '/argentina', label: 'Army Bomb BTS en Argentina' }
]

const legalLinks = [
  { href: '/legal/terminos', label: 'Términos y condiciones' },
  { href: '/legal/devoluciones', label: 'Devoluciones' },
  { href: '/legal/privacidad', label: 'Privacidad' }
]

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[color:var(--border)]/50">
      <div className="container mx-auto px-6 py-12">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[color:var(--accent-gold)] to-[color:var(--accent-purple)] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
                Army Bomb BTS
              </span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {footerLinks.map((link) => (
                <a 
                  key={link.href}
                  href={link.href} 
                  className="text-sm text-[color:var(--text-secondary)] hover:text-[color:var(--accent-gold)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[color:var(--bg-card)] text-sm hover:bg-[color:var(--border)] transition-colors"
              >
                <FileText className="w-4 h-4" />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Legal notice */}
        <div className="mt-10 pt-8 border-t border-[color:var(--border)]/30">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-[color:var(--accent-pink)] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[color:var(--text-secondary)] leading-relaxed">
                ⚠️ Aviso de Autonomía: Operamos como una plataforma independiente de Personal Shopper para la 
                adquisición de merchandising oficial, funcionando como una entidad ajena a las redes de distribuidores 
                y organizadores oficiales.
              </p>
            </div>
            
            <p className="text-xs text-[color:var(--text-muted)] leading-relaxed">
              Todo encargo aplica según nuestros <a href="/legal/terminos" className="underline hover:text-[color:var(--accent-gold)]">Términos y Condiciones</a>. Léelos aquí.
            </p>
            
            <p className="text-xs text-[color:var(--text-muted)]">
              © 2026 SOMOS es un servicio independiente de gestión de compras operado por Ravehub.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}