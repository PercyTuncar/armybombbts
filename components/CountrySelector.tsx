'use client'

import React from 'react'
import Link from 'next/link'
import { COUNTRY_CONFIG } from '../lib/constants'
import { Globe2, ArrowRight } from 'lucide-react'

export default function CountrySelector() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 text-[color:var(--text-secondary)]">
        <Globe2 className="w-5 h-5" />
        <span className="text-sm uppercase tracking-wider">Selecciona tu país</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(COUNTRY_CONFIG).map(([key, cfg], index) => (
          <Link 
            key={key} 
            href={`/${key}`} 
            className="group block rounded-2xl border border-[color:var(--border)] bg-gradient-to-b from-[color:var(--bg-card)] to-[color:var(--bg-elevated)] p-6 text-left transition-all duration-300 card-hover relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-[color:var(--accent-purple)]/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:translate-x-5 group-hover:-translate-y-5 transition-transform duration-500" />
            
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{cfg.flag}</span>
                  <div>
                    <div className="text-xl font-semibold text-[color:var(--text-primary)]">{cfg.country}</div>
                    <div className="text-xs text-[color:var(--text-secondary)] mt-1">Servicio en {Math.ceil(index * 100 + 20)} ciudades</div>
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[color:var(--accent-gold)] opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all" />
            </div>
            
            <div className="mt-4 pt-4 border-t border-[color:var(--border)]/50">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[color:var(--text-secondary)]">Desde</span>
                <span className="text-lg font-mono text-[color:var(--accent-gold)]">{cfg.basePrice} USD</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}