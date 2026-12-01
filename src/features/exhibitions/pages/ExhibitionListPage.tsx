import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'
import ExhibitionListSection from '../components/ExhibitionListSection'

export default function ExhibitionListPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="기획전 관리"
        description="기획전의 기간·노출·전시 상품을 관리합니다."
        actions={
          <Button asChild>
            <Link to="/exhibitions/create">
              <Plus />
              기획전 등록
            </Link>
          </Button>
        }
      />
      <AsyncBoundary pendingFallback={<TableSkeleton rows={4} columns={5} message="기획전 목록을 불러오는 중입니다..." />} className="rounded-xl border bg-card">
        <ExhibitionListSection />
      </AsyncBoundary>
    </div>
  )
}
