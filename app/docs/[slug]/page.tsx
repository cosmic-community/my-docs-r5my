// app/docs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDocPage, getMetafieldValue } from '@/lib/cosmic'
import MarkdownContent from '@/components/MarkdownContent'
import ReadingAssistant from '@/components/ReadingAssistant'
import VersionBadge from '@/components/VersionBadge'

export default async function DocPageView({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const docPage = await getDocPage(slug)

  if (!docPage) {
    notFound()
  }

  const title = getMetafieldValue(docPage.metadata?.title) || docPage.title
  const summary = getMetafieldValue(docPage.metadata?.summary)
  const content = getMetafieldValue(docPage.metadata?.content)
  const readingTime = docPage.metadata?.reading_time
  const section = docPage.metadata?.section
  const version = docPage.metadata?.applies_to_version

  return (
    <article>
      <ReadingAssistant contentId="doc-content" />

      <div className="non-essential">
        {section && (
          <Link
            href={`/sections/${section.slug}`}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            ← {getMetafieldValue(section.metadata?.name) || section.title}
          </Link>
        )}
      </div>

      <header className="mt-4 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
        {summary && <p className="mt-3 text-lg text-slate-600">{summary}</p>}

        <div className="mt-4 flex flex-wrap items-center gap-3 non-essential">
          {typeof readingTime === 'number' && readingTime > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              ⏱ {readingTime} min read
            </span>
          )}
          {version && (
            <span className="inline-flex items-center gap-2 text-xs text-slate-500">
              Applies to {getMetafieldValue(version.metadata?.version_number) || version.title}
              <VersionBadge status={version.metadata?.status} />
            </span>
          )}
        </div>
      </header>

      <div className="mt-8">
        <MarkdownContent id="doc-content" content={content} />
      </div>
    </article>
  )
}