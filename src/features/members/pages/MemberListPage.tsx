import { useState, useTransition } from 'react'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'
import MemberListSection from '../components/members/MemberListSection'

export default function MemberListPage() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 목록을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-5">
      <PageHeader title="회원 관리" description="가입한 회원을 확인합니다." />
      <AsyncBoundary pendingFallback={<TableSkeleton columns={6} message="회원 목록을 불러오는 중입니다..." />} resetKeys={[page]} className="rounded-xl border bg-card">
        <PendingSection pending={isPending}>
          <MemberListSection page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
