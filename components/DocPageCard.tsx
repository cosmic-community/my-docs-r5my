import Link from 'next/link'
import type { DocPage } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface DocPageCardProps {
  docPage: DocPage
}

export default function DocPageCard({ docPage }: DocPageCardProps) {
  const title = getMetafieldValue(docPage.metadata?.title) || docPage.title
  const summary = getMetafieldValue(docPage.metadata?.summary)
  const readingTime = docPage.metadata?.reading_time

  return (
    <Link
      href={`/docs/${docPage.slug}`}
      className="group block rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
          {title}
        </h3>
        {typeof readingTime === 'number' && readingTime > 0 && (
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">
            {readingTime} min
          </span>
        )}
      </div>
      {summary && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">{summary}</p>
      )}
    </Link>
  )
}