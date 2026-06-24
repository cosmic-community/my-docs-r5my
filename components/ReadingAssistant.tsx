'use client'

import { useEffect, useRef, useState } from 'react'

const FONT_SIZES = [
  { label: 'A', value: '0.9375rem', name: 'Small' },
  { label: 'A', value: '1rem', name: 'Medium' },
  { label: 'A', value: '1.125rem', name: 'Large' },
  { label: 'A', value: '1.25rem', name: 'X-Large' },
]

export default function ReadingAssistant({ contentId }: { contentId: string }) {
  const [fontIndex, setFontIndex] = useState(1)
  const [focusMode, setFocusMode] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLElement | null>(null)

  // Apply font size and focus mode to the content element
  useEffect(() => {
    const el = document.getElementById(contentId)
    if (!el) return
    containerRef.current = el
    const selected = FONT_SIZES[fontIndex]
    if (selected) {
      el.style.setProperty('--reading-font-size', selected.value)
    }
    if (focusMode) {
      document.body.classList.add('focus-mode')
    } else {
      document.body.classList.remove('focus-mode')
    }
    return () => {
      document.body.classList.remove('focus-mode')
    }
  }, [fontIndex, focusMode, contentId])

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current || document.getElementById(contentId)
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalHeight = el.offsetHeight - window.innerHeight
      const scrolled = -rect.top
      if (totalHeight <= 0) {
        setProgress(scrolled >= 0 ? 100 : 0)
        return
      }
      const pct = Math.min(100, Math.max(0, (scrolled / totalHeight) * 100))
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [contentId])

  return (
    <>
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-brand-500 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating control panel */}
      <div className="fixed bottom-6 left-6 z-50 non-essential">
        {open && (
          <div className="mb-3 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Reading Assistant
            </p>

            <div className="mb-4">
              <p className="mb-2 text-sm font-medium text-slate-700">Font Size</p>
              <div className="flex items-center gap-2">
                {FONT_SIZES.map((size, i) => (
                  <button
                    key={size.name}
                    onClick={() => setFontIndex(i)}
                    aria-label={`Font size ${size.name}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      fontIndex === i
                        ? 'border-brand-500 bg-brand-50 text-brand-700'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                    style={{ fontSize: `${0.75 + i * 0.125}rem` }}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Focus Mode</span>
              <button
                onClick={() => setFocusMode(!focusMode)}
                aria-label="Toggle focus mode"
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  focusMode ? 'bg-brand-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                    focusMode ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle reading assistant"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-colors hover:bg-brand-700"
        >
          {open ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <span className="text-lg">🧘</span>
          )}
        </button>
      </div>
    </>
  )
}