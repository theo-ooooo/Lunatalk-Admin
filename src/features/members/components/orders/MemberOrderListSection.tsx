import { useState } from 'react'
import { useParams } from 'react-router'
import MemberOrderTable from './MemberOrderTable'
import MemberOrderPagination from './MemberOrderPagination'
import { useQuery } from '@tanstack/react-query'
import { memberQueries } from '../../queries'
import LoadingState from '@/components/feedback/LoadingState'

export default function MemberOrderListSection() {
  const { id } = useParams()
  const [page, setPage] = useState(0)

  const { data, isLoading, error } = useQuery(memberQueries.orders(Number(id), page))

  if (isLoading) return <LoadingState message="주문 내역을 불러오는 중입니다..." className="py-12" />
  if (error || !data) return <p className="text-destructive py-12 text-center">불러오기 실패</p>

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-3">주문 내역</h2>
      <div className="border rounded-xl p-4 bg-white shadow-sm">
        <MemberOrderTable orders={data.content} />
        <MemberOrderPagination currentPage={data.number} totalPages={data.totalPages} onPageChange={setPage} />
      </div>
    </div>
  )
}
