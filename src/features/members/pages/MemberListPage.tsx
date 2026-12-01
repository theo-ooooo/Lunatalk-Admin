import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { memberQueries } from '../queries'
import MemberTable from '../components/members/MemberTable'
import Pagination from '@/components/shared/Pagination'
import LoadingState from '@/components/feedback/LoadingState'

export default function MemberListPage() {
  const [page, setPage] = useState(0)
  const { data, isLoading, error } = useQuery(memberQueries.list(page))

  if (isLoading) {
    return <LoadingState message="회원 목록을 불러오는 중입니다..." />
  }

  if (error || !data) {
    return <p className="text-center text-destructive py-20">회원 불러오기 실패</p>
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight">회원 목록</h2>
        <p className="text-xs sm:text-sm text-muted-foreground">가입된 회원을 확인하고 관리할 수 있습니다.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-lg border shadow-sm overflow-hidden">
        <MemberTable members={data.content} />
      </div>

      <Pagination currentPage={data.number} totalPages={data.totalPages} onPageChange={(p) => setPage(p)} />
    </div>
  )
}
