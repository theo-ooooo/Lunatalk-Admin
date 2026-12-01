import { Toaster } from 'sonner'
import { useTheme } from '@/lib/theme/context'

// 현재 테마를 따라가는 전역 토스트
export default function AppToaster() {
  const { resolvedTheme } = useTheme()
  return <Toaster richColors position="top-center" theme={resolvedTheme} />
}
