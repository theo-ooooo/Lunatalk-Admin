import { useState, useTransition } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import MemberOrderTable from './MemberOrderTable'
import MemberOrderPagination from './MemberOrderPagination'
import { memberQueries } from '../../queries'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'

export default function MemberOrderListSection({ memberId }: { memberId: number }) {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 주문 내역을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-3">주문 내역</h2>
      <div className="border rounded-xl p-4 bg-white shadow-sm">
        <AsyncBoundary loadingMessage="주문 내역을 불러오는 중입니다..." resetKeys={[page]} className="py-12">
          <PendingSection pending={isPending}>
            <MemberOrderList memberId={memberId} page={page} onPageChange={handlePageChange} />
          </PendingSection>
        </AsyncBoundary>
      </div>
    </div>
  )
}

function MemberOrderList({ memberId, page, onPageChange }: { memberId: number; page: number; onPageChange: (page: number) => void }) {
  const { data } = useSuspenseQuery(memberQueries.orders(memberId, page))

  return (
    <>
      <MemberOrderTable orders={data.content} />
      <MemberOrderPagination currentPage={data.number} totalPages={data.totalPages} onPageChange={onPageChange} />
    </>
  )
}
