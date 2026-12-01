import { format } from 'date-fns'
import { ShoppingBag } from 'lucide-react'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { ORDER_STATUS_BADGE, toOrderStatusValue } from '../../constants'
import type { Order } from '../../types'

const columns: DataTableColumn<Order>[] = [
  {
    key: 'orderNumber',
    header: '주문번호',
    headerClassName: 'min-w-[140px] sm:w-[180px]',
    className: 'font-mono text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-medium',
    cell: (order) => order.orderNumber,
  },
  {
    key: 'username',
    header: '회원',
    headerClassName: 'min-w-[80px]',
    className: 'text-gray-900 dark:text-gray-100 text-xs sm:text-sm',
    cell: (order) => order.username,
  },
  {
    key: 'status',
    header: '상태',
    headerClassName: 'min-w-[100px] sm:w-[120px]',
    cell: (order) => <StatusBadge value={toOrderStatusValue(order.status) || order.status} map={ORDER_STATUS_BADGE} />,
  },
  {
    key: 'totalPrice',
    header: '총 금액',
    headerClassName: 'min-w-[100px] sm:w-[140px] text-right',
    className: 'text-right font-semibold text-green-700 dark:text-green-400 text-xs sm:text-sm',
    cell: (order) => `${order.totalPrice.toLocaleString()}원`,
  },
  {
    key: 'createdAt',
    header: '주문일',
    headerClassName: 'min-w-[120px] sm:w-[160px]',
    className: 'text-xs sm:text-sm text-gray-600 dark:text-gray-400',
    cell: (order) => format(new Date(order.createdAt), 'yyyy-MM-dd HH:mm'),
  },
]

export default function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      columns={columns}
      rows={orders}
      rowKey={(order) => order.orderId}
      getRowHref={(order) => `/orders/${order.orderNumber}`}
      getRowLabel={(order) => `주문 ${order.orderNumber} 상세 보기`}
      empty={<EmptyState icon={ShoppingBag} title="주문 내역이 없습니다" description="검색 조건을 변경해보세요." />}
    />
  )
}
