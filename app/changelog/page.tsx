import { getChangelogEntries, getMetafieldValue } from '@/lib/cosmic'
import ChangeTypeBadge from '@/components/ChangeTypeBadge'

export default async function ChangelogPage() {
  const entries = await getChangelogEntries()

  return (
    <div>
      <header className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <span className="text-4xl">📋</span>
          <h1 className="text-3xl font-extrabold text-slate-900">Changelog</h1>
        </div>
        <p className="mt-3 text-slate-600">A chronological history of all changes.</p>
      </header>

      <section className="mt-8">
        {entries.length === 0 ? (
          <p className="text-slate-500">No changelog entries yet.</p>
        ) : (
          <ol className="relative border-l border-slate-200 pl-6 space-y-8">
            {entries.map((entry) => {
              const title = getMetafieldValue(entry.metadata?.title) || entry.title
              const description = getMetafieldValue(entry.metadata?.description)
              const date = getMetafieldValue(entry.metadata?.date)
              const version = entry.metadata?.related_version

              return (
                <li key={entry.id} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-brand-500 ring-4 ring-brand-100" />
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <ChangeTypeBadge changeType={entry.metadata?.change_type} />
                      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
                    </div>
                    {description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                        {description}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      {date && <span>{date}</span>}
                      {version && (
                        <span>
                          · {getMetafieldValue(version.metadata?.version_number) || version.title}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>
    </div>
  )
}