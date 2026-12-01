import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface TableSkeletonProps {
  rows?: number
  columns?: number
  // 화면 낭독기에 알릴 문구
  message?: string
  // card: 카드 테두리까지, plain: 이미 카드 안에 있을 때
  variant?: 'card' | 'plain'
  className?: string
}

const WIDTHS = ['w-24', 'w-40', 'w-16', 'w-20', 'w-28', 'w-14']

// 목록을 처음 불러오는 동안 보여줄 표 모양 자리 표시
export default function TableSkeleton({ rows = 8, columns = 5, message = '목록을 불러오는 중입니다...', variant = 'card', className }: TableSkeletonProps) {
  return (
    <div role="status" aria-live="polite" className={cn(variant === 'card' && 'overflow-hidden rounded-xl border bg-card shadow-xs', className)}>
      <span className="sr-only">{message}</span>
      <div className="flex h-10 items-center gap-6 border-b bg-muted/50 px-4">
        {Array.from({ length: columns }).map((_, col) => (
          <Skeleton key={col} className={cn('h-3', col === 1 ? 'flex-1 max-w-24' : 'w-14')} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, row) => (
        <div key={row} className="flex h-[49px] items-center gap-6 border-b px-4 last:border-0">
          {Array.from({ length: columns }).map((_, col) => (
            <Skeleton key={col} className={cn('h-3.5', col === 1 ? 'flex-1 max-w-56' : WIDTHS[(row + col) % WIDTHS.length])} />
          ))}
        </div>
      ))}
    </div>
  )
}
