import type { StatusMap } from '@/components/shared/StatusBadge'

// 카테고리 상태 배지. 매핑에 없는 상태는 서버 값을 그대로 보여준다
export const CATEGORY_STATUS_BADGE: StatusMap = {
  ACTIVE: { label: '활성', tone: 'success' },
  INACTIVE: { label: '비활성', tone: 'neutral' },
}
