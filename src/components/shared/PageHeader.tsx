import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: ReactNode
  description?: ReactNode
  // 오른쪽(모바일에서는 아래)에 놓을 버튼 등
  actions?: ReactNode
  // 지정하면 제목 왼쪽에 뒤로 가기 링크를 보여준다
  backTo?: string
  backLabel?: string
  className?: string
}

// 모든 페이지 상단의 제목·설명·액션 영역
export default function PageHeader({ title, description, actions, backTo, backLabel = '목록으로', className }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4', className)}>
      <div className="flex items-center gap-4 min-w-0">
        {backTo && (
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link to={backTo} aria-label={backLabel} title={backLabel}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        )}
        <div className="space-y-1 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight break-words">{title}</h2>
          {description && <p className="text-xs sm:text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto shrink-0">{actions}</div>}
    </div>
  )
}
