import { useSuspenseQuery } from '@tanstack/react-query'
import Pagination from '@/components/shared/Pagination'
import { productQueries } from '../queries'
import ProductListTable from './ProductListTable'

export default function ProductListSection({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  const { data } = useSuspenseQuery(productQueries.list({ page, size: 10 }))

  return (
    <>
      <ProductListTable products={data.content} />
      <Pagination currentPage={page} totalPages={data.totalPages} totalElements={data.totalElements} onPageChange={onPageChange} />
    </>
  )
}
