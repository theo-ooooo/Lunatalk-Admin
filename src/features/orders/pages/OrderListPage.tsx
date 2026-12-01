import { useState, useTransition } from 'react'
import type { OrderFilterParams } from '../types'
import OrderFilterForm from '../components/list/OrderFilterForm'
import OrderListSection from '../components/list/OrderListSection'
import PaymentStatisticsAggregateButton from '../components/list/PaymentStatisticsAggregateButton'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'

export default function OrderListPage() {
  const [page, setPage] = useState(0)
  const [filters, setFilters] = useState<OrderFilterParams>({})
  const [isPending, startTransition] = useTransition()

  // 검색·페이지 이동 결과를 불러오는 동안 현재 목록을 유지한다
  const handleSearch = (filters: OrderFilterParams) => {
    startTransition(() => {
      setPage(0)
      setFilters(filters)
    })
  }

  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-5">
      <PageHeader title="주문 관리" description="전체 주문을 검색하고 상세 화면에서 상태와 배송 정보를 관리합니다." actions={<PaymentStatisticsAggregateButton />} />

      <div className="space-y-3">
        <OrderFilterForm onSearch={handleSearch} />

        <AsyncBoundary pendingFallback={<TableSkeleton columns={5} message="주문 목록을 불러오는 중입니다..." />} resetKeys={[page, filters]} className="rounded-xl border bg-card">
          <PendingSection pending={isPending}>
            <OrderListSection page={page} filters={filters} setPage={handlePageChange} />
          </PendingSection>
        </AsyncBoundary>
      </div>
    </div>
  )
}
