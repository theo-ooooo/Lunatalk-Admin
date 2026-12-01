import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: ReactNode
  description?: ReactNode
  // 제목 오른쪽 버튼 등
  actions?: ReactNode
  children: ReactNode
  // 카드 아래 버튼 영역 (저장 등)
  footer?: ReactNode
  className?: string
  contentClassName?: string
}

// 제목이 있는 카드 섹션 (상세 화면의 정보 블록 등)
export default function SectionCard({ title, description, actions, children, footer, className, contentClassName }: SectionCardProps) {
  return (
    <section className={cn('rounded-xl border bg-card text-card-foreground shadow-xs', className)}>
      <header className="flex items-start justify-between gap-3 border-b px-4 py-3 sm:px-5">
        <div className="min-w-0 space-y-0.5">
          <h2 className="text-sm font-semibold leading-6">{title}</h2>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </header>
      <div className={cn('p-4 sm:p-5', contentClassName)}>{children}</div>
      {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t bg-muted/40 px-4 py-3 sm:px-5">{footer}</footer>}
    </section>
  )
}
