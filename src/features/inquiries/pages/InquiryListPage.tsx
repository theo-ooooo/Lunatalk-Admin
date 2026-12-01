import { useState, useTransition } from 'react'
import type { InquiryListParams } from '../types'
import InquiryFilterForm from '../components/InquiryFilterForm'
import InquiryListSection from '../components/InquiryListSection'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'

export default function InquiryListPage() {
  const [page, setPage] = useState(0)
  const [filters, setFilters] = useState<InquiryListParams>({
    page: 0,
    size: 10,
  })
  const [isPending, startTransition] = useTransition()

  // 검색·페이지 이동 결과를 불러오는 동안 현재 목록을 유지한다
  const handleSearch = (newFilters: InquiryListParams) => {
    startTransition(() => {
      setPage(0)
      setFilters(newFilters)
    })
  }

  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-5">
      <PageHeader title="문의 관리" description="고객 문의를 검색하고 답변합니다." />

      <div className="space-y-3">
        <InquiryFilterForm onSearch={handleSearch} />

        <AsyncBoundary pendingFallback={<TableSkeleton columns={6} message="문의 목록을 불러오는 중입니다..." />} resetKeys={[page, filters]} className="rounded-xl border bg-card">
          <PendingSection pending={isPending}>
            <InquiryListSection page={page} filters={filters} setPage={handlePageChange} />
          </PendingSection>
        </AsyncBoundary>
      </div>
    </div>
  )
}
