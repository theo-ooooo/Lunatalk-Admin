import { useSuspenseQuery } from '@tanstack/react-query'
import { Package, Users, ShoppingCart, CalendarRange, Tag, Wallet } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { dashboardQueries } from '../queries'
import { formatCurrency, formatNumber } from '../format'
import StatCard from './StatCard'

const GRID = 'grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'

export default function DashboardStatsGrid() {
  const { data: dashboard } = useSuspenseQuery(dashboardQueries.summary())

  return (
    <div className={GRID}>
      <StatCard label="오늘 매출" value={formatCurrency(dashboard.todaySales)} icon={Wallet} highlight />
      <StatCard label="오늘 주문" value={`${formatNumber(dashboard.todayOrderCount)}건`} icon={ShoppingCart} to="/orders" />
      <StatCard label="등록 상품" value={formatNumber(dashboard.productCount)} icon={Package} to="/products" />
      <StatCard label="회원" value={formatNumber(dashboard.memberCount)} icon={Users} to="/members" />
      <StatCard label="진행 중 기획전" value={formatNumber(dashboard.activeExhibitionCount)} icon={CalendarRange} to="/exhibitions" />
      <StatCard label="카테고리" value={formatNumber(dashboard.categoryCount)} icon={Tag} to="/categories" />
    </div>
  )
}

export function DashboardStatsSkeleton() {
  return (
    <div role="status" aria-live="polite" className={GRID}>
      <span className="sr-only">대시보드 통계를 불러오는 중입니다...</span>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="size-7" />
          </div>
          <Skeleton className="mt-3 h-7 w-20" />
        </div>
      ))}
    </div>
  )
}
