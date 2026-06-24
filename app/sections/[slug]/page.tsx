// app/sections/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSection, getDocPagesBySection, getMetafieldValue } from '@/lib/cosmic'
import DocPageCard from '@/components/DocPageCard'

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const section = await getSection(slug)

  if (!section) {
    notFound()
  }

  const docPages = await getDocPagesBySection(section.id)
  const icon = getMetafieldValue(section.metadata?.icon)
  const name = getMetafieldValue(section.metadata?.name) || section.title
  const description = getMetafieldValue(section.metadata?.description)

  return (
    <div>
      <Link href="/" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back home
      </Link>

      <header className="mt-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          {icon && <span className="text-4xl">{icon}</span>}
          <h1 className="text-3xl font-extrabold text-slate-900">{name}</h1>
        </div>
        {description && <p className="mt-3 max-w-2xl text-slate-600">{description}</p>}
      </header>

      <section className="mt-8">
        {docPages.length === 0 ? (
          <p className="text-slate-500">No documentation pages in this section yet.</p>
        ) : (
          <div className="grid gap-4">
            {docPages.map((page) => (
              <DocPageCard key={page.id} docPage={page} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}