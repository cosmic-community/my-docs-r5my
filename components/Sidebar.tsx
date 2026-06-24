import Link from 'next/link'
import type { Section } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface SidebarProps {
  sections: Section[]
}

export default function Sidebar({ sections }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-72 lg:border-r lg:border-slate-200 lg:bg-white">
      <div className="px-6 py-6 border-b border-slate-200">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">📚</span>
          <span className="text-lg font-bold text-slate-900">My Docs</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin px-4 py-6 space-y-1">
        <Link
          href="/"
          className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          🏠 Home
        </Link>

        <div className="pt-4">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sections
          </p>
          {sections.length === 0 ? (
            <p className="px-3 text-sm text-slate-400">No sections yet</p>
          ) : (
            sections.map((section) => {
              const icon = getMetafieldValue(section.metadata?.icon)
              const name = getMetafieldValue(section.metadata?.name) || section.title
              return (
                <Link
                  key={section.id}
                  href={`/sections/${section.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                >
                  {icon && <span className="mr-2">{icon}</span>}
                  {name}
                </Link>
              )
            })
          )}
        </div>

        <div className="pt-4 space-y-1">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Resources
          </p>
          <Link
            href="/versions"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            🔖 Versions
          </Link>
          <Link
            href="/changelog"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            📋 Changelog
          </Link>
        </div>
      </nav>
    </aside>
  )
}