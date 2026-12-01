import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from '@/router'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './index.css'
import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { toast } from 'sonner'
import { ThemeProvider } from '@/lib/theme/ThemeProvider'
import { TooltipProvider } from '@/components/ui/tooltip'
import AppToaster from '@/components/feedback/AppToaster'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 4xx(없는 리소스·잘못된 요청 등)는 다시 요청해도 같으므로 재시도하지 않는다.
      // 401/403 은 axios 인터셉터가 토큰 재발급 후 원 요청을 이미 재시도한다
      retry: (failureCount, error) => {
        const status = isAxiosError(error) ? error.response?.status : undefined
        if (status !== undefined && status >= 400 && status < 500) return false
        return failureCount < 1
      },
    },
  },
  mutationCache: new MutationCache({
    // 자체 onError 가 없는 mutation 의 실패를 공통 토스트로 알린다 (onError 를 정의한 mutation 은 직접 처리)
    onError: (error, _variables, _onMutateResult, mutation) => {
      if (mutation.options.onError) return
      const serverMessage = isAxiosError<{ data?: { message?: string } }>(error) ? error.response?.data?.data?.message : undefined
      toast.error(serverMessage || '요청에 실패했습니다.')
    },
  }),
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider delayDuration={300}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <AppToaster />
        </QueryClientProvider>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
)
