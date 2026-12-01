import type { StatusMap } from '@/components/shared/StatusBadge'

// 서버 OrderStatus enum 과 1:1 로 맞춘다 (lunatalk-core OrderStatus.kt)
// 조회 응답은 label(한글)로 오고, 수정·필터 요청은 value(enum 이름)로 보낸다
export const ORDER_STATUSES = [
  { value: 'ORDER_PENDING', label: '주문대기' },
  { value: 'ORDERED', label: '주문완료' },
  { value: 'PAYMENT_COMPLETED', label: '결제 완료' },
  { value: 'PAYMENT_FAILED', label: '결제 실패' },
  { value: 'CANCELLED', label: '결제 취소' },
  { value: 'SHIPPED', label: '배송중' },
  { value: 'DELIVERED', label: '배송완료' },
] as const

const normalize = (s: string) => s.replace(/\s/g, '')

// 응답의 한글 상태(또는 이미 enum 이름인 값)를 enum 이름으로 바꾼다. 모르는 값은 빈 문자열
export function toOrderStatusValue(status: string | null | undefined): string {
  if (!status) return ''
  const found = ORDER_STATUSES.find((s) => s.value === status || normalize(s.label) === normalize(status))
  return found?.value ?? ''
}

export type OrderStatusValue = (typeof ORDER_STATUSES)[number]['value']

// 주문 상태 배지 (enum 이름 기준). 목록 응답의 한글 상태는 toOrderStatusValue 로 바꿔서 찾는다
export const ORDER_STATUS_BADGE = {
  ORDER_PENDING: { label: '주문대기', tone: 'neutral' },
  ORDERED: { label: '주문완료', tone: 'info' },
  PAYMENT_COMPLETED: { label: '결제 완료', tone: 'success' },
  PAYMENT_FAILED: { label: '결제 실패', tone: 'danger' },
  CANCELLED: { label: '결제 취소', tone: 'danger' },
  SHIPPED: { label: '배송중', tone: 'info' },
  DELIVERED: { label: '배송완료', tone: 'success' },
} satisfies StatusMap<OrderStatusValue>

// 배송 상태 (배송 정보 수정 Select)
export const DELIVERY_STATUSES = [
  { value: 'READY', label: '배송 준비중' },
  { value: 'SHIPPED', label: '배송중' },
  { value: 'DELIVERED', label: '배송 완료' },
  { value: 'RETURNED', label: '반품' },
  { value: 'REDELIVERY', label: '재배송' },
] as const

export const COURIER_COMPANIES = [
  { value: 'CJ_LOGISTICS', label: 'CJ대한통운' },
  { value: 'HANJIN', label: '한진택배' },
  { value: 'LOTTE', label: '롯데택배' },
  { value: 'KOREA_POST', label: '우체국택배' },
  { value: 'LOGEN', label: '로젠택배' },
  { value: 'UPS', label: 'UPS' },
  { value: 'DHL', label: 'DHL' },
  { value: 'FEDEX', label: 'FedEx' },
  { value: 'OTHER', label: '기타' },
] as const
