import Link from 'next/link'
import { getSections, getVersions, getChangelogEntries } from '@/lib/cosmic'
import SectionCard from '@/components/SectionCard'
import VersionBadge from '@/components/VersionBadge'
import ChangeTypeBadge from '@/components/ChangeTypeBadge'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function HomePage() {
  const [sections, versions, changelog] = await Promise.all([
    getSections(),
    getVersions(),
    getChangelogEntries(),
  ])

  const currentVersion = versions[0]
  const recentChanges = changelog.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 px-8 py-12 text-white sm:px-12 sm:py-16">
        <span className="text-4xl">📚</span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">My Docs</h1>
        <p className="mt-3 max-w-2xl text-brand-100">
          Everything you need to know, organized by section. Read comfortably with the built-in
          Reading Assistant.
        </p>
        {currentVersion && (
          <div className="mt-6 flex items-center gap-3">
            <Link
              href={`/versions`}
              className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur transition-colors hover:bg-white/25"
            >
              🔖 {getMetafieldValue(currentVersion.metadata?.version_number) || currentVersion.title}
              <VersionBadge status={currentVersion.metadata?.status} />
            </Link>
          </div>
        )}
      </section>

      {/* Sections */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Documentation Sections</h2>
        </div>
        {sections.length === 0 ? (
          <p className="mt-4 text-slate-500">No sections have been created yet.</p>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {sections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>
        )}
      </section>

      {/* Recent changelog */}
      {recentChanges.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Recent Changes</h2>
            <Link href="/changelog" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              View all →
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {recentChanges.map((entry) => {
              const title = getMetafieldValue(entry.metadata?.title) || entry.title
              const date = getMetafieldValue(entry.metadata?.date)
              return (
                <div
                  key={entry.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <ChangeTypeBadge changeType={entry.metadata?.change_type} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{title}</p>
                      {date && <p className="mt-0.5 text-xs text-slate-400">{date}</p>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}