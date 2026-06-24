import { getVersions, getMetafieldValue } from '@/lib/cosmic'
import VersionBadge from '@/components/VersionBadge'
import MarkdownContent from '@/components/MarkdownContent'

export default async function VersionsPage() {
  const versions = await getVersions()

  return (
    <div>
      <header className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🔖</span>
          <h1 className="text-3xl font-extrabold text-slate-900">Versions</h1>
        </div>
        <p className="mt-3 text-slate-600">Release history and version status.</p>
      </header>

      <section className="mt-8 space-y-6">
        {versions.length === 0 ? (
          <p className="text-slate-500">No versions have been published yet.</p>
        ) : (
          versions.map((version) => {
            const number = getMetafieldValue(version.metadata?.version_number) || version.title
            const releaseDate = getMetafieldValue(version.metadata?.release_date)
            const notes = getMetafieldValue(version.metadata?.release_notes)

            return (
              <div key={version.id} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-900">{number}</h2>
                    <VersionBadge status={version.metadata?.status} />
                  </div>
                  {releaseDate && (
                    <span className="text-sm text-slate-400">{releaseDate}</span>
                  )}
                </div>
                {notes && (
                  <div className="mt-4">
                    <MarkdownContent content={notes} />
                  </div>
                )}
              </div>
            )
          })
        )}
      </section>
    </div>
  )
}