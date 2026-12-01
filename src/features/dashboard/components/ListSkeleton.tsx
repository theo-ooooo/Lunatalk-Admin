import { Skeleton } from '@/components/ui/skeleton'

// 대시보드 목록 카드용 자리 표시
export default function ListSkeleton({ rows = 5, message }: { rows?: number; message: string }) {
  return (
    <div role="status" aria-live="polite" className="divide-y">
      <span className="sr-only">{message}</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 py-3">
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  )
}
