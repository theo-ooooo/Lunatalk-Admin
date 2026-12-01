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
  neutral: 'bg-zinc-100 text-zinc-700 ring-zinc-500/15 dark:bg-zinc-500/15 dark:text-zinc-300 dark:ring-zinc-400/20',
  info: 'bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/25',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/25',
  warning: 'bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25',
  danger: 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/25',
}

const DOT_CLASS: Record<StatusTone, string> = {
  neutral: 'bg-zinc-400',
  info: 'bg-sky-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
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
  const tone = style?.tone

  return (
    <span
      className={cn(
        'inline-flex h-5 shrink-0 items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
        tone ? TONE_CLASS[tone] : 'bg-transparent text-muted-foreground ring-border',
        className,
      )}
    >
      {tone && <span className={cn('size-1.5 rounded-full', DOT_CLASS[tone])} aria-hidden />}
      {style?.label ?? value}
    </span>
  )
}
