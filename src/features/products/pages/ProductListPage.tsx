import { useState, useTransition } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import PendingSection from '@/components/feedback/PendingSection'
import PageHeader from '@/components/shared/PageHeader'
import ProductListSection from '../components/ProductListSection'

export default function ProductListPage() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()

  // 다음 페이지를 불러오는 동안 현재 목록을 유지한다
  const handlePageChange = (nextPage: number) => {
    startTransition(() => setPage(nextPage))
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="상품 목록"
        description="등록된 모든 상품을 조회하고 관리할 수 있습니다."
        actions={
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/products/new">+ 상품 등록</Link>
          </Button>
        }
      />
      <AsyncBoundary loadingMessage="상품 목록을 불러오는 중입니다..." resetKeys={[page]}>
        <PendingSection pending={isPending}>
          <ProductListSection page={page} onPageChange={handlePageChange} />
        </PendingSection>
      </AsyncBoundary>
    </div>
  )
}
