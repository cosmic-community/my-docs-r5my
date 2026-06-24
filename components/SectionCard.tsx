import Link from 'next/link'
import type { Section } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface SectionCardProps {
  section: Section
}

export default function SectionCard({ section }: SectionCardProps) {
  const icon = getMetafieldValue(section.metadata?.icon)
  const name = getMetafieldValue(section.metadata?.name) || section.title
  const description = getMetafieldValue(section.metadata?.description)

  return (
    <Link
      href={`/sections/${section.slug}`}
      className="group block rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        {icon && <span className="text-3xl">{icon}</span>}
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
          {name}
        </h3>
      </div>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">{description}</p>
      )}
      <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
        Browse docs
        <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}