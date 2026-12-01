import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

interface LoadingStateProps {
  message?: string
  className?: string
}

// 페이지·섹션 단위 데이터 로딩 표시 (AsyncBoundary 의 Suspense fallback). 화면 전체를 덮어야 할 때는 FullPageLoader를 쓴다
export default function LoadingState({ message = '불러오는 중입니다...', className }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className={cn('flex flex-col items-center justify-center gap-3 py-20', className)}>
      <Spinner className="h-6 w-6 text-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}
