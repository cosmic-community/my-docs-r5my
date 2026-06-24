'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Section } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface MobileNavProps {
  sections: Section[]
}

export default function MobileNav({ sections }: MobileNavProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="text-2xl">📚</span>
          <span className="text-lg font-bold text-slate-900">My Docs</span>
        </Link>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-colors"
        >
          {open ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav className="px-4 pb-4 space-y-1 border-t border-slate-100">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            🏠 Home
          </Link>
          {sections.map((section) => {
            const icon = getMetafieldValue(section.metadata?.icon)
            const name = getMetafieldValue(section.metadata?.name) || section.title
            return (
              <Link
                key={section.id}
                href={`/sections/${section.slug}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700"
              >
                {icon && <span className="mr-2">{icon}</span>}
                {name}
              </Link>
            )
          })}
          <Link
            href="/versions"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            🔖 Versions
          </Link>
          <Link
            href="/changelog"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            📋 Changelog
          </Link>
        </nav>
      )}
    </div>
  )
}