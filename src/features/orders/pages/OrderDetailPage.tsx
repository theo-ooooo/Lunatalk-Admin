import { useParams } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { orderQueries } from '../queries'
import OrderDetailSection from '../components/detail/OrderDetailSection'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function OrderDetailPage() {
  const { orderNumber = '' } = useParams<{ orderNumber: string }>()

  const { data } = useSuspenseQuery(orderQueries.detail(orderNumber))

  return <OrderDetailSection orderDetail={data} />
}
