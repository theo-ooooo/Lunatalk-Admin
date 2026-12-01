import { Link } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { ShoppingBag } from 'lucide-react'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { orderQueries } from '@/features/orders/queries'
import { ORDER_STATUS_BADGE, toOrderStatusValue } from '@/features/orders/constants'
import { formatCurrency } from '../format'

const LIMIT = 5

// 주문 목록 첫 페이지(주문 관리 화면과 같은 쿼리)에서 최근 주문 몇 건을 보여준다
export default function RecentOrders() {
  const { data } = useSuspenseQuery(orderQueries.list({ page: 0 }))
  const orders = data.content.slice(0, LIMIT)

  if (orders.length === 0) return <EmptyState variant="plain" icon={ShoppingBag} title="주문이 없습니다" />

  return (
    <ul className="-mx-2 divide-y">
      {orders.map((order) => (
        <li key={order.orderId}>
          <Link
            to={`/orders/${order.orderNumber}`}
            aria-label={`주문 ${order.orderNumber} 상세 보기`}
            className="flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[13px] font-medium">{order.orderNumber}</p>
              <p className="truncate text-xs text-muted-foreground">
                {order.username} · <span className="tabular-nums">{dayjs(order.createdAt).format('MM.DD HH:mm')}</span>
              </p>
            </div>
            <StatusBadge value={toOrderStatusValue(order.status) || order.status} map={ORDER_STATUS_BADGE} className="hidden sm:inline-flex" />
            <p className="w-24 shrink-0 text-right text-sm font-medium tabular-nums">{formatCurrency(order.totalPrice)}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
