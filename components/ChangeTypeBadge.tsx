import { getMetafieldValue } from '@/lib/cosmic'

interface ChangeTypeBadgeProps {
  changeType?: unknown
}

export default function ChangeTypeBadge({ changeType }: ChangeTypeBadgeProps) {
  const value = getMetafieldValue(changeType)
  if (!value) return null

  const styles: Record<string, string> = {
    Added: 'bg-green-100 text-green-700',
    Changed: 'bg-blue-100 text-blue-700',
    Fixed: 'bg-purple-100 text-purple-700',
    Removed: 'bg-red-100 text-red-700',
    Deprecated: 'bg-amber-100 text-amber-700',
    Security: 'bg-rose-100 text-rose-700',
  }

  const className = styles[value] || 'bg-slate-100 text-slate-600'

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}>
      {value}
    </span>
  )
}