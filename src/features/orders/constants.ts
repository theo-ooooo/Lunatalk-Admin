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
