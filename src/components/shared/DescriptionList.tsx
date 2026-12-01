import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface DescriptionItem {
  label: ReactNode
  value: ReactNode
  // 값 영역 클래스 (숫자 정렬 등)
  className?: string
}

// 상세 화면의 "라벨 : 값" 목록
export default function DescriptionList({ items, className }: { items: DescriptionItem[]; className?: string }) {
  return (
    <dl className={cn('divide-y text-sm', className)}>
      {items.map((item, index) => (
        <div key={index} className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
          <dt className="shrink-0 text-muted-foreground">{item.label}</dt>
          <dd className={cn('min-w-0 text-right font-medium break-words', item.className)}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
