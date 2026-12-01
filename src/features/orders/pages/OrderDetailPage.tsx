import { useParams } from 'react-router'

import { useOrderDetail } from '../hooks/useOrderDetail'
import OrderDetailSection from '../components/detail/OrderDetailSection'
import LoadingState from '@/components/feedback/LoadingState'

export default function OrderDetailPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>()

  const { data, isPending, isError } = useOrderDetail(orderNumber as string)

  if (isPending) return <LoadingState message="주문 정보를 불러오는 중입니다..." />
  if (isError || !data) return <p className="p-6 text-sm">주문 정보를 불러오지 못했습니다.</p>

  return <OrderDetailSection orderDetail={data} />
}
