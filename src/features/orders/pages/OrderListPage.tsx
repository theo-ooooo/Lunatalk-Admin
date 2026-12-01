import { useState, useTransition } from 'react'
import type { OrderFilterParams } from '../types'
import OrderFilterForm from '../components/list/OrderFilterForm'
import OrderListSection from '../components/list/OrderListSection'
import PaymentStatisticsAggregateButton from '../components/list/PaymentStatisticsAggregateButton'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'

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
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">전체 주문 관리</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">관리자가 전체 주문을 검색, 확인하고 상세 페이지로 접근할 수 있습니다.</p>
        </div>
        <PaymentStatisticsAggregateButton />
      </div>

      <OrderFilterForm onSearch={handleSearch} />

      <AsyncBoundary loadingMessage="주문 목록을 불러오는 중입니다..." resetKeys={[page, filters]} className="bg-white dark:bg-gray-900 rounded-lg border shadow-sm">
        <PendingSection pending={isPending}>
          <OrderListSection page={page} filters={filters} setPage={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
