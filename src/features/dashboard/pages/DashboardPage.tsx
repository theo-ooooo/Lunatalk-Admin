import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import DashboardSummary from '../components/DashboardSummary'
import QuickActions from '../components/QuickActions'

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="대시보드" description="Lunatalk 관리자 대시보드에 오신 것을 환영합니다" />
      {/* 통계를 불러오는 동안에도 헤더와 빠른 액션은 바로 보여준다 */}
      <AsyncBoundary loadingMessage="대시보드를 불러오는 중입니다...">
        <DashboardSummary />
      </AsyncBoundary>
      <QuickActions />
    </div>
  )
}
