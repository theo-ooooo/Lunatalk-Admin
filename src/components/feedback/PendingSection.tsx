import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PendingSectionProps {
  pending: boolean
  children: ReactNode
  className?: string
}

// startTransition 으로 다음 페이지·필터 결과를 불러오는 동안 이전 내용을 흐리게 유지한다
export default function PendingSection({ pending, children, className }: PendingSectionProps) {
  return (
    <div aria-busy={pending} className={cn('transition-opacity', pending && 'pointer-events-none opacity-60', className)}>
      {children}
    </div>
  )
}
