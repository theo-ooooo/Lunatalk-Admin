import { useParams } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import PageHeader from '@/components/shared/PageHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import { ORDER_STATUS_BADGE, toOrderStatusValue } from '../constants'
import { orderQueries } from '../queries'
import OrderDetailSection from '../components/detail/OrderDetailSection'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function OrderDetailPage() {
  const { orderNumber = '' } = useParams<{ orderNumber: string }>()

  const { data } = useSuspenseQuery(orderQueries.detail(orderNumber))

  return (
    <div className="space-y-5">
      <PageHeader
        title={<span className="font-mono tracking-tight">{data.orderNumber}</span>}
        description={`${data.member.nickname || data.member.username} · ${dayjs(data.createdAt).format('YYYY-MM-DD HH:mm')} 주문`}
        meta={<StatusBadge value={toOrderStatusValue(data.status) || data.status} map={ORDER_STATUS_BADGE} />}
        backTo="/orders"
        backLabel="주문 목록"
      />
      <OrderDetailSection orderDetail={data} />
    </div>
  )
}
