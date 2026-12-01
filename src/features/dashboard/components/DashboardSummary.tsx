import { useSuspenseQuery } from '@tanstack/react-query'
import { dashboardQueries } from '../queries'
import DashboardStatsGrid from './DashboardStatsGrid'
import OrderTrendChart from './OrderTrendChart'

const formatNumber = (num: number) => new Intl.NumberFormat('ko-KR').format(num)

const formatCurrency = (num: number) => new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(num)

export default function DashboardSummary() {
  const { data: dashboard } = useSuspenseQuery(dashboardQueries.summary())

  return (
    <>
      <DashboardStatsGrid dashboard={dashboard} formatNumber={formatNumber} formatCurrency={formatCurrency} />
      <OrderTrendChart dailyOrderCounts={dashboard.dailyOrderCounts} />
    </>
  )
}
