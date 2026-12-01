import { cn } from '@/lib/utils'

// Lunatalk 로고 마크 (사이드바·로그인)
export default function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-sm', className)} aria-hidden>
      <span className="text-sm font-bold">L</span>
    </div>
  )
}
