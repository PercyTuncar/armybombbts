'use client'

import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import type { CountryFAQ } from '../lib/country-content'

export default function FAQSection({
  title,
  items
}: {
  title: string
  items: CountryFAQ[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-6 h-6 text-[color:var(--accent-gold)]" />
        <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
          {title}
        </h2>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={idx}
              className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
              >
                <span className="font-semibold text-sm sm:text-base text-[color:var(--text-primary)]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 text-[color:var(--accent-gold)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {/* Content stays in the DOM (not unmounted) so it's always crawlable, matching FAQPage JSON-LD */}
              <div
                className={`px-4 sm:px-5 text-sm text-[color:var(--text-secondary)] leading-relaxed transition-all ${
                  isOpen ? 'pb-4 sm:pb-5 max-h-none opacity-100' : 'max-h-0 opacity-0 overflow-hidden pb-0'
                }`}
              >
                {item.answer}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
