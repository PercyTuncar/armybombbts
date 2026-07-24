'use client'

import React, { useRef } from 'react'
import type { Review } from '../lib/types'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useMediaQuery } from '../hooks/useMediaQuery'

function StarIcon({ filled }: { filled?: boolean }) {
  return (
    <Star
      className={`w-4 h-4 ${filled ? 'fill-[color:var(--accent-gold)] text-[color:var(--accent-gold)]' : 'text-[color:var(--text-muted)]'}`}
      aria-hidden
    />
  )
}

function PartialStar({ fill }: { fill: number }) {
  // fill is a number between 0 and 1
  const percentage = Math.max(0, Math.min(1, fill)) * 100

  return (
    <div className="relative inline-block w-4 h-4" aria-hidden>
      {/* Empty star (background) */}
      <Star className="absolute inset-0 w-4 h-4 text-[color:var(--text-muted)]" />
      {/* Filled star clipped to percentage */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${percentage}%` }}
      >
        <Star className="w-4 h-4 fill-[color:var(--accent-gold)] text-[color:var(--accent-gold)]" />
      </div>
    </div>
  )
}

function RatingStars({ rating, size = 4 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return <PartialStar key={i} fill={fill} />
      })}
    </div>
  )
}

export default function ReviewsSection({ reviews = [] as Review[] }: { reviews?: Review[] }) {
  const reviewCount = reviews.length
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / Math.max(1, reviewCount)).toFixed(1)
  const isMobile = useMediaQuery('(max-width: 639px)')
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Lo que dicen nuestras ARMY
          </h2>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-2">
              <RatingStars rating={Number(avg)} />
              <span className="text-2xl font-bold text-[color:var(--accent-gold)]">{avg}/5</span>
            </div>
            <span className="text-sm text-[color:var(--text-secondary)]">{reviewCount} reseñas verificadas</span>
          </div>
        </div>
        
        {isMobile && (
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-2 rounded-lg bg-[color:var(--bg-card)] hover:bg-[color:var(--border)] transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2 rounded-lg bg-[color:var(--bg-card)] hover:bg-[color:var(--border)] transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="relative reviews-scroll-wrapper">
        <div 
          ref={scrollRef}
          className="reviews-scroll"
        >
          <div className="reviews-track">
            {reviews.map((r, i) => (
              <article 
                key={i} 
                className="p-6 bg-gradient-to-b from-[color:var(--bg-card)] to-[color:var(--bg-elevated)] rounded-2xl min-w-[280px] max-w-[320px] flex flex-col h-full"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[color:var(--accent-purple)]/20 flex items-center justify-center">
                        <span className="text-lg">{r.flag}</span>
                      </div>
                      <div>
                        <div className="font-medium text-[color:var(--text-primary)]">{r.name}</div>
                        <div className="text-xs text-[color:var(--text-secondary)]">{r.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <StarIcon key={idx} filled={idx < r.rating} />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed line-clamp-4">
                    {r.text}
                  </p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-[color:var(--border)]/50">
                  <span className="inline-flex items-center gap-1 text-xs text-[color:var(--success)] font-semibold">
                    <span className="w-2 h-2 bg-[color:var(--success)] rounded-full" />
                    Compra verificada
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}