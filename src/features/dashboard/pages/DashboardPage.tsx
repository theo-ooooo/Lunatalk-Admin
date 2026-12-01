import { useQuery } from '@tanstack/react-query'
import { dashboardQueries } from '../queries'
import DashboardHeader from '../components/DashboardHeader'
import DashboardStatsGrid from '../components/DashboardStatsGrid'
import OrderTrendChart from '../components/OrderTrendChart'
import QuickActions from '../components/QuickActions'
import LoadingState from '@/components/feedback/LoadingState'

export default function DashboardPage() {
  const { data: dashboard, isLoading } = useQuery(dashboardQueries.summary())

  if (isLoading) {
    return <LoadingState message="대시보드를 불러오는 중입니다..." />
  }

  if (!dashboard) {
    return null
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('ko-KR').format(num)
  }

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
    }).format(num)
  }

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <DashboardHeader />
      <DashboardStatsGrid dashboard={dashboard} formatNumber={formatNumber} formatCurrency={formatCurrency} />
      <OrderTrendChart dailyOrderCounts={dashboard.dailyOrderCounts} />
      <QuickActions />
    </div>
  )
}
