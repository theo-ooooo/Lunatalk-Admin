import { useSuspenseQuery } from '@tanstack/react-query'
import { categoryQueries } from '../queries'
import CategoryTable from '../components/CategoryTable'
import CategoryAddButton from '../components/CategoryAddButton'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'

export default function CategoryListPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">카테고리 목록</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">등록된 카테고리를 확인하고 관리하세요.</p>
        </div>
        <div className="w-full sm:w-auto">
          <CategoryAddButton />
        </div>
      </div>
      <AsyncBoundary loadingMessage="카테고리를 불러오는 중입니다...">
        <CategoryListSection />
      </AsyncBoundary>
    </div>
  )
}

function CategoryListSection() {
  const { data: categories } = useSuspenseQuery(categoryQueries.list())

  return <CategoryTable categories={categories} />
}
