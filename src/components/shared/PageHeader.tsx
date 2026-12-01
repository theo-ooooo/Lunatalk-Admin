import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: ReactNode
  description?: ReactNode
  // 오른쪽(모바일에서는 아래)에 놓을 버튼 등
  actions?: ReactNode
  // 지정하면 제목 위에 뒤로 가기 링크를 보여준다
  backTo?: string
  backLabel?: string
  // 제목 옆 배지 등
  meta?: ReactNode
  className?: string
}

// 모든 페이지 상단의 제목·설명·액션 영역
export default function PageHeader({ title, description, actions, backTo, backLabel = '목록으로', meta, className }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="min-w-0 space-y-1">
        {backTo && (
          <Link
            to={backTo}
            className="-ml-1 mb-1 inline-flex items-center gap-0.5 rounded-sm px-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-3.5" aria-hidden />
            {backLabel}
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight break-words sm:text-2xl">{title}</h1>
          {meta}
        </div>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
