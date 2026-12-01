import { isAxiosError } from 'axios'
import { AlertTriangle, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ErrorStateProps {
  error: unknown
  // 404 일 때 보여줄 문구. 없으면 404 도 일반 오류로 취급한다
  notFoundMessage?: string
  message?: string
  onRetry?: () => void
  className?: string
}

// 페이지·섹션 단위 데이터 조회 실패 표시. 404 는 다시 시도해도 같은 결과라 재시도 버튼 대신 뒤로 가기를 보여준다
export default function ErrorState({ error, notFoundMessage, message = '정보를 불러오지 못했습니다.', onRetry, className }: ErrorStateProps) {
  const notFound = !!notFoundMessage && isAxiosError(error) && error.response?.status === 404
  const Icon = notFound ? SearchX : AlertTriangle

  return (
    <div role="alert" className={cn('flex flex-col items-center justify-center gap-3 px-4 py-16 text-center', className)}>
      <div
        className={cn(
          'flex size-10 items-center justify-center rounded-lg border shadow-xs',
          notFound ? 'bg-muted/60 text-muted-foreground' : 'border-destructive/20 bg-destructive/10 text-destructive',
        )}
      >
        <Icon className="size-5" aria-hidden />
      </div>
      <p className="text-sm font-medium">{notFound ? notFoundMessage : message}</p>
      {notFound ? (
        <Button variant="outline" size="sm" onClick={() => window.history.back()}>
          이전 페이지로
        </Button>
      ) : (
        onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            다시 시도
          </Button>
        )
      )}
    </div>
  )
}
