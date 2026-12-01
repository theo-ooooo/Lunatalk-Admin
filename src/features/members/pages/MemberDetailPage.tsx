import { useParams } from 'react-router'
import { usePrefetchQuery } from '@tanstack/react-query'
import PageHeader from '@/components/shared/PageHeader'
import MemberOrderListSection from '../components/orders/MemberOrderListSection'
import MemberDetailSection from '../components/members/MemberDetailSection'
import { memberQueries } from '../queries'

// 회원 정보 로딩·404·오류는 라우트 단위 경계(AdminLayout)가, 주문 내역은 섹션 자체 경계가 담당한다
export default function MemberDetailPage() {
  const { id } = useParams()
  const memberId = Number(id)

  // 회원 정보와 주문 내역 첫 페이지를 동시에 요청한다 (회원 정보를 기다린 뒤 주문 내역을 요청하지 않도록)
  usePrefetchQuery(memberQueries.orders(memberId, 0))

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="회원 상세" backTo="/members" />
      <MemberDetailSection memberId={memberId} />
      <MemberOrderListSection memberId={memberId} />
    </div>
  )
}
