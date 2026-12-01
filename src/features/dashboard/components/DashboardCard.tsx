import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DashboardCardProps {
  title: ReactNode
  description?: ReactNode
  // 오른쪽 위 "전체 보기" 링크
  moreTo?: string
  moreLabel?: string
  children: ReactNode
  className?: string
}

// 대시보드 섹션 카드 (제목 + 전체 보기 링크)
export default function DashboardCard({ title, description, moreTo, moreLabel = '전체 보기', children, className }: DashboardCardProps) {
  return (
    <section className={cn('flex flex-col rounded-xl border bg-card shadow-xs', className)}>
      <header className="flex items-start justify-between gap-3 px-4 pt-4 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
        </div>
        {moreTo && (
          <Link
            to={moreTo}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-sm text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {moreLabel}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        )}
      </header>
      <div className="flex-1 px-4 pt-3 pb-4 sm:px-5">{children}</div>
    </section>
  )
}
