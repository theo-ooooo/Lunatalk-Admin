import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import { Skeleton } from '@/components/ui/skeleton'
import DashboardStatsGrid, { DashboardStatsSkeleton } from '../components/DashboardStatsGrid'
import DashboardCard from '../components/DashboardCard'
import OrderTrendChart from '../components/OrderTrendChart'
import RecentOrders from '../components/RecentOrders'
import PendingInquiries, { PendingInquiryCount } from '../components/PendingInquiries'
import ListSkeleton from '../components/ListSkeleton'

// 섹션마다 경계를 따로 두어 하나가 늦거나 실패해도 나머지는 먼저 보여준다
export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="대시보드" description="오늘의 주문·매출과 처리할 일을 한눈에 확인합니다." />

      <AsyncBoundary pendingFallback={<DashboardStatsSkeleton />} errorMessage="통계를 불러오지 못했습니다." className="rounded-xl border bg-card py-10">
        <DashboardStatsGrid />
      </AsyncBoundary>

      <DashboardCard title="최근 7일 주문" description="일별 주문 수">
        <AsyncBoundary
          pendingFallback={
            <div role="status" aria-live="polite">
              <span className="sr-only">주문 추이를 불러오는 중입니다...</span>
              <Skeleton className="h-7 w-16" />
              <Skeleton className="mt-3 h-[180px] w-full sm:h-[200px]" />
            </div>
          }
          errorMessage="주문 추이를 불러오지 못했습니다."
          className="py-10"
        >
          <OrderTrendChart />
        </AsyncBoundary>
      </DashboardCard>

      <div className="grid gap-5 lg:grid-cols-2">
        <DashboardCard title="최근 주문" moreTo="/orders">
          <AsyncBoundary pendingFallback={<ListSkeleton message="최근 주문을 불러오는 중입니다..." />} errorMessage="최근 주문을 불러오지 못했습니다." className="py-10">
            <RecentOrders />
          </AsyncBoundary>
        </DashboardCard>

        <DashboardCard
          title={
            <span className="inline-flex items-center">
              답변 대기 문의
              {/* 건수 표시는 부가 정보라 로딩·실패 시 조용히 숨긴다 (목록 쪽 경계가 상태를 보여준다) */}
              <ErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <PendingInquiryCount />
                </Suspense>
              </ErrorBoundary>
            </span>
          }
          moreTo="/inquiries"
        >
          <AsyncBoundary pendingFallback={<ListSkeleton message="답변 대기 문의를 불러오는 중입니다..." />} errorMessage="문의를 불러오지 못했습니다." className="py-10">
            <PendingInquiries />
          </AsyncBoundary>
        </DashboardCard>
      </div>
    </div>
  )
}
