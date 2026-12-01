import { Suspense, type ReactNode } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { QueryErrorResetBoundary } from '@tanstack/react-query'
import LoadingState from './LoadingState'
import ErrorState from './ErrorState'

interface AsyncBoundaryProps {
  children: ReactNode
  loadingMessage?: string
  // 기본 LoadingState 대신 쓸 로딩 UI (작은 영역용)
  pendingFallback?: ReactNode
  notFoundMessage?: string
  errorMessage?: string
  // 값이 바뀌면 에러 상태를 초기화하고 다시 렌더링한다 (페이지·필터 등)
  resetKeys?: unknown[]
  className?: string
}

// useSuspenseQuery 를 쓰는 영역을 감싸는 Suspense + ErrorBoundary.
// "다시 시도" 시 QueryErrorResetBoundary 로 실패한 쿼리를 초기화해 다시 요청한다
export default function AsyncBoundary({ children, loadingMessage, pendingFallback, notFoundMessage, errorMessage, resetKeys, className }: AsyncBoundaryProps) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={() => reset()}
          resetKeys={resetKeys}
          fallbackRender={({ error, resetErrorBoundary }) => (
            <ErrorState error={error} notFoundMessage={notFoundMessage} message={errorMessage} onRetry={() => resetErrorBoundary()} className={className} />
          )}
        >
          <Suspense fallback={pendingFallback ?? <LoadingState message={loadingMessage} className={className} />}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  )
}
