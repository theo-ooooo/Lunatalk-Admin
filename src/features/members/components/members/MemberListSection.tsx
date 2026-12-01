import { useSuspenseQuery } from '@tanstack/react-query'
import Pagination from '@/components/shared/Pagination'
import { memberQueries } from '../../queries'
import MemberTable from './MemberTable'

export default function MemberListSection({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  const { data } = useSuspenseQuery(memberQueries.list(page))

  return (
    <>
      <MemberTable members={data.content} />
      <Pagination currentPage={data.number} totalPages={data.totalPages} totalElements={data.totalElements} onPageChange={onPageChange} />
    </>
  )
}
