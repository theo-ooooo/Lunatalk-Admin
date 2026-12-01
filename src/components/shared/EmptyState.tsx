import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  // card: 단독으로 놓이는 카드, plain: 이미 카드 안에 있을 때 (테두리·배경 없음)
  variant?: 'card' | 'plain'
  className?: string
}

// 목록·섹션에 보여줄 데이터가 없을 때의 안내
export default function EmptyState({ icon: Icon, title, description, action, variant = 'card', className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center', variant === 'card' ? 'rounded-xl border border-dashed bg-card px-6 py-14' : 'px-4 py-10', className)}>
      <div className="mb-3 flex size-10 items-center justify-center rounded-lg border bg-muted/60 text-muted-foreground shadow-xs">
        <Icon className="size-5" aria-hidden />
      </div>
      <p className="text-sm font-semibold">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  )
}
