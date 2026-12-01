import Pagination from '@/components/shared/Pagination'
import { useSuspenseQuery } from '@tanstack/react-query'
import { orderQueries } from '../../queries'
import type { OrderFilterParams } from '../../types'
import OrderTable from './OrderTable'

export default function OrderListSection({ page, filters, setPage }: { page: number; filters: OrderFilterParams; setPage: (p: number) => void }) {
  const { data } = useSuspenseQuery(orderQueries.list({ page, ...filters }))

  return (
    <div>
      <OrderTable orders={data.content} />
      <Pagination currentPage={data.number} totalPages={data.totalPages} totalElements={data.totalElements} onPageChange={setPage} />
    </div>
  )
}
