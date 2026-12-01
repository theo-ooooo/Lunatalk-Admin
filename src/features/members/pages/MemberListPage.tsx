import { useState, useTransition } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { memberQueries } from '../queries'
import MemberTable from '../components/members/MemberTable'
import Pagination from '@/components/shared/Pagination'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'

export default function MemberListPage() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 목록을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight">회원 목록</h2>
        <p className="text-xs sm:text-sm text-muted-foreground">가입된 회원을 확인하고 관리할 수 있습니다.</p>
      </div>

      <AsyncBoundary loadingMessage="회원 목록을 불러오는 중입니다..." resetKeys={[page]}>
        <PendingSection pending={isPending} className="space-y-4 sm:space-y-6">
          <MemberListSection page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}

function MemberListSection({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  const { data } = useSuspenseQuery(memberQueries.list(page))

  return (
    <>
      <div className="bg-white dark:bg-gray-900 rounded-lg border shadow-sm overflow-hidden">
        <MemberTable members={data.content} />
      </div>

      <Pagination currentPage={data.number} totalPages={data.totalPages} onPageChange={onPageChange} />
    </>
  )
}
