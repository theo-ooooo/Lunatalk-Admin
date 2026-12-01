import { useState, useTransition } from 'react'
import type { InquiryListParams } from '../types'
import InquiryFilterForm from '../components/InquiryFilterForm'
import InquiryListSection from '../components/InquiryListSection'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'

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
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight">문의 관리</h2>
        <p className="text-xs sm:text-sm text-muted-foreground">전체 문의를 검색하고 답변할 수 있습니다.</p>
      </div>

      <InquiryFilterForm onSearch={handleSearch} />

      <AsyncBoundary loadingMessage="문의 목록을 불러오는 중입니다..." resetKeys={[page, filters]}>
        <PendingSection pending={isPending}>
          <InquiryListSection page={page} filters={filters} setPage={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
