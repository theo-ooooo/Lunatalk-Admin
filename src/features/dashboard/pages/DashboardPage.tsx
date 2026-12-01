import { useSuspenseQuery } from '@tanstack/react-query'
import { dashboardQueries } from '../queries'
import DashboardHeader from '../components/DashboardHeader'
import DashboardStatsGrid from '../components/DashboardStatsGrid'
import OrderTrendChart from '../components/OrderTrendChart'
import QuickActions from '../components/QuickActions'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('ko-KR').format(num)
}

const formatCurrency = (num: number) => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
  }).format(num)
}

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <DashboardHeader />
      {/* 통계를 불러오는 동안에도 헤더와 빠른 액션은 바로 보여준다 */}
      <AsyncBoundary loadingMessage="대시보드를 불러오는 중입니다...">
        <DashboardSummary />
      </AsyncBoundary>
      <QuickActions />
    </div>
  )
}

function DashboardSummary() {
  const { data: dashboard } = useSuspenseQuery(dashboardQueries.summary())

  return (
    <>
      <DashboardStatsGrid dashboard={dashboard} formatNumber={formatNumber} formatCurrency={formatCurrency} />
      <OrderTrendChart dailyOrderCounts={dashboard.dailyOrderCounts} />
    </>
  )
}
