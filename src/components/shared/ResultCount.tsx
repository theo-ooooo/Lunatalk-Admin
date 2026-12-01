import { cn } from '@/lib/utils'

// 목록 아래의 "총 N건" 표시
export default function ResultCount({ count, unit = '건', className }: { count: number; unit?: string; className?: string }) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)}>
      총 <span className="font-medium text-foreground tabular-nums">{count.toLocaleString()}</span>
      {unit}
    </p>
  )
}
