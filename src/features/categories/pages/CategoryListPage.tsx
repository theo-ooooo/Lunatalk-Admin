import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'
import CategoryAddButton from '../components/CategoryAddButton'
import CategoryListSection from '../components/CategoryListSection'

export default function CategoryListPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="카테고리 관리" description="상품 카테고리와 노출 여부를 관리합니다." actions={<CategoryAddButton />} />
      <AsyncBoundary pendingFallback={<TableSkeleton rows={4} columns={6} message="카테고리를 불러오는 중입니다..." />} className="rounded-xl border bg-card">
        <CategoryListSection />
      </AsyncBoundary>
    </div>
  )
}
