import { useState, useTransition } from 'react'
import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import TableSkeleton from '@/components/shared/TableSkeleton'
import ProductListSection from '../components/ProductListSection'

export default function ProductListPage() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 목록을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="상품 관리"
        description="등록된 상품을 조회하고 관리합니다."
        actions={
          <Button asChild>
            <Link to="/products/new">
              <Plus />
              상품 등록
            </Link>
          </Button>
        }
      />
      <AsyncBoundary pendingFallback={<TableSkeleton columns={6} message="상품 목록을 불러오는 중입니다..." />} resetKeys={[page]} className="rounded-xl border bg-card">
        <PendingSection pending={isPending}>
          <ProductListSection page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
