import { useQuery } from '@tanstack/react-query'
import { inquiryQueries } from '../queries'
import InquiryTable from './InquiryTable'
import Pagination from '@/components/shared/Pagination'
import type { InquiryListParams } from '../types'
import LoadingState from '@/components/feedback/LoadingState'

interface Props {
  page: number
  filters: InquiryListParams
  setPage: (page: number) => void
}

export default function InquiryListSection({ page, filters, setPage }: Props) {
  const { data, isLoading } = useQuery(
    inquiryQueries.list({
      ...filters,
      page,
    }),
  )

  if (isLoading) {
    return <LoadingState message="문의 목록을 불러오는 중입니다..." />
  }

  return (
    <div className="space-y-4">
      <InquiryTable inquiries={data?.content ?? []} />
      <Pagination currentPage={page} totalPages={data?.totalPages ?? 1} onPageChange={setPage} />
    </div>
  )
}
