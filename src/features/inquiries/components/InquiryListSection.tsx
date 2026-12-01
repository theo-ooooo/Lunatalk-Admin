import { useSuspenseQuery } from '@tanstack/react-query'
import { inquiryQueries } from '../queries'
import InquiryTable from './InquiryTable'
import Pagination from '@/components/shared/Pagination'
import type { InquiryListParams } from '../types'

interface Props {
  page: number
  filters: InquiryListParams
  setPage: (page: number) => void
}

export default function InquiryListSection({ page, filters, setPage }: Props) {
  const { data } = useSuspenseQuery(
    inquiryQueries.list({
      ...filters,
      page,
    }),
  )

  return (
    <div>
      <InquiryTable inquiries={data.content} />
      <Pagination currentPage={page} totalPages={data.totalPages} totalElements={data.totalElements} onPageChange={setPage} />
    </div>
  )
}
