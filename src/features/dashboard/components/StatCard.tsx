import { Link } from 'react-router'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  icon: LucideIcon
  // 지정하면 카드 전체가 해당 화면으로 가는 링크가 된다
  to?: string
  // 강조 카드 (오늘 매출 등)
  highlight?: boolean
}

export default function StatCard({ label, value, icon: Icon, to, highlight = false }: StatCardProps) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[13px] font-medium text-muted-foreground">{label}</p>
        <div className={cn('flex size-7 shrink-0 items-center justify-center rounded-md', highlight ? 'bg-brand-soft text-brand-soft-foreground' : 'bg-muted text-muted-foreground')}>
          <Icon className="size-3.5" aria-hidden />
        </div>
      </div>
      <p className="mt-2 truncate text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
    </>
  )

  const className = 'block rounded-xl border bg-card p-4 shadow-xs transition-colors'

  if (!to) return <div className={className}>{body}</div>
  return (
    <Link to={to} className={cn(className, 'hover:border-foreground/15 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}>
      {body}
    </Link>
  )
}
