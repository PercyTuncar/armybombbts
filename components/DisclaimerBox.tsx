'use client'

import React from 'react'
import { Wallet, AlertTriangle, Calendar, PackageX, Shield } from 'lucide-react'

type DisclaimerType = 'warning' | 'error' | 'info' | 'success' | 'neutral'

interface DisclaimerItem {
  type: DisclaimerType
  icon: React.ReactNode
  title: string
  content: string
}

export default function DisclaimerBox({ country }: { country: string }) {
  const disclaimers: DisclaimerItem[] = [
    {
      type: 'warning',
      icon: <Wallet className="w-5 h-5" />,
      title: 'Sistema de 2 pagos',
      content: 'Pagas hoy la parte 1 (productos + flete + gestión). El segundo pago se realiza a DHL cuando el paquete llegue.'
    },
    {
      type: 'error',
      icon: <AlertTriangle className="w-5 h-5" />,
      title: 'Responsabilidad de aduanas',
      content: `El cliente es responsable de los aranceles e impuestos locales según la normativa de ${country}. Este costo varía según tu país.`
    },
    {
      type: 'info',
      icon: <Calendar className="w-5 h-5" />,
      title: 'Fechas de entrega',
      content: 'Preventa — Envío estimado Jun. 2026. Los tiempos pueden variar por disponibilidad y aduana.'
    },
    {
      type: 'neutral',
      icon: <PackageX className="w-5 h-5" />,
      title: 'Sin devoluciones',
      content: 'Por tratarse de compras internacionales y preventas, no aceptamos reembolsos salvo por daños demostrables.'
    },
    {
      type: 'success',
      icon: <Shield className="w-5 h-5" />,
      title: 'Servicio Independiente',
      content: 'Operamos como plataforma independiente de Personal Shopper.'
    }
  ]

  const getTypeStyles = (type: DisclaimerType) => {
    switch (type) {
      case 'warning': return 'from-[color:var(--warning)]/10 to-[color:var(--warning)]/5 border-[color:var(--warning)]/20'
      case 'error': return 'from-[color:var(--error)]/10 to-[color:var(--error)]/5 border-[color:var(--error)]/20'
      case 'info': return 'from-[color:var(--accent-purple)]/10 to-[color:var(--accent-purple)]/5 border-[color:var(--accent-purple)]/20'
      case 'success': return 'from-[color:var(--success)]/10 to-[color:var(--success)]/5 border-[color:var(--success)]/20'
      case 'neutral': return 'from-[color:var(--text-muted)]/10 to-[color:var(--text-muted)]/5 border-[color:var(--text-muted)]/20'
      default: return 'from-[color:var(--text-muted)]/10 to-[color:var(--text-muted)]/5 border-[color:var(--text-muted)]/20'
    }
  }

  return (
    <section className="py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {disclaimers.map((item, index) => (
            <div 
              key={index} 
              className={`p-5 rounded-2xl bg-gradient-to-b ${getTypeStyles(item.type)} border backdrop-blur-sm transition-transform hover:scale-105`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 text-[color:var(--accent-gold)]">{item.icon}</div>
                <div>
                  <h3 className="font-semibold text-[color:var(--text-primary)]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[color:var(--text-secondary)] leading-relaxed">{item.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}