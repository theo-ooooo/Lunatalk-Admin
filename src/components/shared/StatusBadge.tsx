import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export interface StatusStyle {
  label: string
  // 없으면 색 없는 outline 배지 (분류·라벨 용)
  tone?: StatusTone
}

// 도메인 값(enum 이름 등) → 표시 라벨·색. 각 기능의 constants.ts 에 정의한다
export type StatusMap<K extends string = string> = Record<K, StatusStyle>

const TONE_CLASS: Record<StatusTone, string> = {
  neutral: 'border-transparent bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  info: 'border-transparent bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  success: 'border-transparent bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  warning: 'border-transparent bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  danger: 'border-transparent bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}

interface StatusBadgeProps {
  value: string | null | undefined
  map: StatusMap
  className?: string
}

// 상태·노출 여부 등 도메인 값을 일관된 라벨·색의 배지로 보여준다. 매핑에 없는 값은 원문 그대로 보여준다
export default function StatusBadge({ value, map, className }: StatusBadgeProps) {
  if (!value) return null
  const style: StatusStyle | undefined = map[value]

  return (
    <Badge variant="outline" className={cn('text-xs font-normal', style?.tone && TONE_CLASS[style.tone], className)}>
      {style?.label ?? value}
    </Badge>
  )
}
