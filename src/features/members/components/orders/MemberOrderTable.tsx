import { TableCell, TableRow } from '@/components/ui/table'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { ORDER_STATUS_BADGE, toOrderStatusValue } from '@/features/orders/constants'
import type { Order } from '@/features/orders/types'
import { ShoppingBag } from 'lucide-react'
import dayjs from 'dayjs'

const columns: DataTableColumn<Order>[] = [
  { key: 'orderNumber', header: '주문번호', headerClassName: 'min-w-[140px]', className: 'font-mono text-[13px] font-medium', cell: (order) => order.orderNumber },
  { key: 'status', header: '상태', headerClassName: 'min-w-[90px]', cell: (order) => <StatusBadge value={toOrderStatusValue(order.status) || order.status} map={ORDER_STATUS_BADGE} /> },
  { key: 'totalPrice', header: '총 금액', headerClassName: 'min-w-[100px] text-right', className: 'text-right font-medium tabular-nums', cell: (order) => `${order.totalPrice.toLocaleString()}원` },
  { key: 'createdAt', header: '주문일', headerClassName: 'min-w-[130px]', className: 'text-muted-foreground tabular-nums', cell: (order) => dayjs(order.createdAt).format('YYYY-MM-DD HH:mm') },
]

// 주문마다 아래에 주문 상품 행을 덧붙인다
function OrderItemRows({ order }: { order: Order }) {
  return order.orderItems.map((item, idx) => (
    <TableRow key={`${order.orderId}-${idx}`} className="bg-muted/30 hover:bg-muted/30">
      <TableCell colSpan={columns.length} className="py-2 pr-4 pl-8">
        <div className="flex items-center justify-between gap-4 text-xs">
          <div className="min-w-0">
            <span className="font-medium">{item.productName}</span>
            <span className="ml-2 text-muted-foreground">{item.color}</span>
          </div>
          <div className="shrink-0 text-right tabular-nums text-muted-foreground">
            {item.price.toLocaleString()}원 × {item.quantity} = <span className="font-medium text-foreground">{item.totalPrice.toLocaleString()}원</span>
          </div>
        </div>
      </TableCell>
    </TableRow>
  ))
}

export default function MemberOrderTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      variant="plain"
      columns={columns}
      rows={orders}
      rowKey={(order) => order.orderId}
      getRowHref={(order) => `/orders/${order.orderNumber}`}
      getRowLabel={(order) => `주문 ${order.orderNumber} 상세 보기`}
      renderSubRows={(order) => <OrderItemRows order={order} />}
      empty={<EmptyState variant="plain" icon={ShoppingBag} title="주문 내역이 없습니다" />}
    />
  )
}
