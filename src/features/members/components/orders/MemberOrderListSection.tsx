import { useState, useTransition } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import MemberOrderTable from './MemberOrderTable'
import { memberQueries } from '../../queries'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import Pagination from '@/components/shared/Pagination'
import SectionCard from '@/components/shared/SectionCard'
import TableSkeleton from '@/components/shared/TableSkeleton'

export default function MemberOrderListSection({ memberId }: { memberId: number }) {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 주문 내역을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <SectionCard title="주문 내역" contentClassName="p-0 sm:p-0">
      <AsyncBoundary pendingFallback={<TableSkeleton variant="plain" rows={5} columns={4} message="주문 내역을 불러오는 중입니다..." />} resetKeys={[page]} className="py-12">
        <PendingSection pending={isPending}>
          <MemberOrderList memberId={memberId} page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </SectionCard>
  )
}

function MemberOrderList({ memberId, page, onPageChange }: { memberId: number; page: number; onPageChange: (page: number) => void }) {
  const { data } = useSuspenseQuery(memberQueries.orders(memberId, page))

  return (
    <>
      <MemberOrderTable orders={data.content} />
      {data.totalPages > 0 && (
        <div className="border-t px-4 pb-3 sm:px-5">
          <Pagination currentPage={data.number} totalPages={data.totalPages} totalElements={data.totalElements} onPageChange={onPageChange} />
        </div>
      )}
    </>
  )
}
