import { useState, useTransition } from 'react'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import MemberListSection from '../components/members/MemberListSection'

export default function MemberListPage() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 목록을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="회원 목록" description="가입된 회원을 확인하고 관리할 수 있습니다." />
      <AsyncBoundary loadingMessage="회원 목록을 불러오는 중입니다..." resetKeys={[page]}>
        <PendingSection pending={isPending} className="space-y-4 sm:space-y-6">
          <MemberListSection page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
