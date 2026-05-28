'use client'

import React, { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { usePathname } from 'next/navigation'

const WHATSAPP_GROUPS: Record<string, { label: string; url: string }> = {
  peru: { label: 'ARMY PERÚ', url: 'https://chat.whatsapp.com/HXqzQToJt3O0TmjaNTOq3K' },
  chile: { label: 'ARMY CHILE', url: 'https://chat.whatsapp.com/K6U3hon8yCK3b5ZiC4Phlp' },
  argentina: { label: 'ARMY ARGENTINA', url: 'https://chat.whatsapp.com/JLfc5fTo6PIIF1Sq0P2cz1' },
  colombia: { label: 'ARMY COLOMBIA', url: 'https://chat.whatsapp.com/Fv8xuLI01pSGKmeEPf61X4' }
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  
  const currentCountry = pathname.split('/')[1] as keyof typeof WHATSAPP_GROUPS | ''
  
  const groups = currentCountry && WHATSAPP_GROUPS[currentCountry]
    ? [WHATSAPP_GROUPS[currentCountry]]
    : shuffleArray(Object.entries(WHATSAPP_GROUPS).map(([key, value]) => ({ ...value, key })))

  return (
    <>
      <button
        aria-label="Únete al grupo de WhatsApp"
        onClick={() => setIsOpen(true)}
        className="fixed z-50 right-4 bottom-4 bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 rounded-full p-4 shadow-2xl hover:scale-110 transition-transform animate-shimmer"
      >
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-white" />
          <span className="hidden sm:inline text-white text-sm font-semibold pr-2">
            ¡Únete a nuestro grupo!
          </span>
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-[color:var(--success)] rounded-full animate-pulse" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative bg-[color:var(--bg-elevated)] rounded-2xl p-6 max-w-sm w-full border border-[color:var(--border)]">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 p-2 rounded-lg hover:bg-[color:var(--bg-card)] transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--text-secondary)]" />
            </button>
            <h3 className="text-lg font-bold mb-4 text-[color:var(--text-primary)]">
              Únete al grupo de WhatsApp
            </h3>
            <div className="space-y-3">
              {groups.map((group) => (
                <a
                  key={group.url}
                  href={group.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 hover:from-green-500/30 hover:to-emerald-500/30 transition-all group"
                >
                  <span className="text-sm font-semibold text-white group-hover:text-green-300">
                    {group.label}
                  </span>
                  <Send className="w-5 h-5 text-green-400 group-hover:text-green-300" />
                </a>
              ))}
              <p className="text-xs text-[color:var(--text-secondary)] mt-3 text-center">
                Únete al grupo de tu país para recibir actualizaciones y soporte
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}