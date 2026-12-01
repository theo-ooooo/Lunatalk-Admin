import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import CategoryAddButton from '../components/CategoryAddButton'
import CategoryListSection from '../components/CategoryListSection'

export default function CategoryListPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="카테고리 목록" description="등록된 카테고리를 확인하고 관리하세요." actions={<CategoryAddButton />} />
      <AsyncBoundary loadingMessage="카테고리를 불러오는 중입니다...">
        <CategoryListSection />
      </AsyncBoundary>
    </div>
  )
}
