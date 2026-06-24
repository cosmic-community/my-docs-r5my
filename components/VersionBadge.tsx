import { getMetafieldValue } from '@/lib/cosmic'

interface VersionBadgeProps {
  status?: unknown
}

export default function VersionBadge({ status }: VersionBadgeProps) {
  const value = getMetafieldValue(status)
  if (!value) return null

  const styles: Record<string, string> = {
    Current: 'bg-green-100 text-green-700',
    Beta: 'bg-amber-100 text-amber-700',
    Deprecated: 'bg-red-100 text-red-700',
    Legacy: 'bg-slate-100 text-slate-600',
  }

  const className = styles[value] || 'bg-brand-100 text-brand-700'

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}>
      {value}
    </span>
  )
}