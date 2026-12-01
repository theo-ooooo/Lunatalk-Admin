import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import ExhibitionListSection from '../components/ExhibitionListSection'

export default function ExhibitionListPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="기획전 목록"
        description="등록된 기획전을 확인하고 관리할 수 있습니다."
        actions={
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/exhibitions/create">+ 기획전 추가</Link>
          </Button>
        }
      />
      <AsyncBoundary loadingMessage="기획전 목록을 불러오는 중입니다..." className="bg-white dark:bg-gray-900 rounded-lg border shadow-sm">
        <ExhibitionListSection />
      </AsyncBoundary>
    </div>
  )
}
