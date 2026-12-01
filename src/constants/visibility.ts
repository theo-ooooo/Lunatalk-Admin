import type { StatusMap } from '@/components/shared/StatusBadge'
import { VISIBILITY } from '@/types/common'

// 상품·카테고리·기획전이 함께 쓰는 노출 여부 라벨과 배지 색
export const VISIBILITY_OPTIONS = [
  { value: VISIBILITY.VISIBLE, label: '노출' },
  { value: VISIBILITY.HIDDEN, label: '비노출' },
] as const

export const VISIBILITY_BADGE = {
  [VISIBILITY.VISIBLE]: { label: '노출', tone: 'success' },
  [VISIBILITY.HIDDEN]: { label: '비노출', tone: 'neutral' },
} satisfies StatusMap<VISIBILITY>
