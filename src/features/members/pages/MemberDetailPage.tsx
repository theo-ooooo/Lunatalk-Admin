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
    <div className="space-y-5">
      <PageHeader title="회원 상세" description="회원 정보와 주문 내역을 확인합니다." backTo="/members" backLabel="회원 목록" />
      <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
        {/* 모바일에서는 프로필이 먼저, 넓은 화면에서는 오른쪽에 둔다 */}
        <div className="lg:sticky lg:top-20 lg:col-start-3 lg:row-start-1">
          <MemberDetailSection memberId={memberId} />
        </div>
        <div className="min-w-0 lg:col-span-2 lg:row-start-1">
          <MemberOrderListSection memberId={memberId} />
        </div>
      </div>
    </div>
  )
}
