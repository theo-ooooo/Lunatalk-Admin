import type { StatusMap } from '@/components/shared/StatusBadge'
import type { InquiryStatus, InquiryType } from './types'

// 문의 타입은 분류라 색 없이 라벨만 둔다
export const INQUIRY_TYPE_BADGE = {
  PRODUCT: { label: '상품 문의' },
  ORDER: { label: '주문 문의' },
  GENERAL: { label: '일반 문의' },
} satisfies StatusMap<InquiryType>

export const INQUIRY_STATUS_BADGE = {
  PENDING: { label: '대기중', tone: 'warning' },
  ANSWERED: { label: '답변완료', tone: 'success' },
  CLOSED: { label: '종료', tone: 'neutral' },
} satisfies StatusMap<InquiryStatus>

// 목록의 답변 여부 열
export const INQUIRY_REPLY_BADGE = {
  REPLIED: { label: '완료', tone: 'success' },
  WAITING: { label: '대기', tone: 'warning' },
} satisfies StatusMap<'REPLIED' | 'WAITING'>

// 필터 Select 옵션
export const INQUIRY_TYPE_OPTIONS = Object.entries(INQUIRY_TYPE_BADGE).map(([value, { label }]) => ({ value: value as InquiryType, label }))
export const INQUIRY_STATUS_OPTIONS = Object.entries(INQUIRY_STATUS_BADGE).map(([value, { label }]) => ({ value: value as InquiryStatus, label }))
