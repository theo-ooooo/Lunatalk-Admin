import { TableCell, TableRow } from '@/components/ui/table'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { ORDER_STATUS_BADGE, toOrderStatusValue } from '@/features/orders/constants'
import type { Order } from '@/features/orders/types'
import { ShoppingBag } from 'lucide-react'

const columns: DataTableColumn<Order>[] = [
  { key: 'orderNumber', header: '주문번호', cell: (order) => order.orderNumber },
  { key: 'status', header: '상태', cell: (order) => <StatusBadge value={toOrderStatusValue(order.status) || order.status} map={ORDER_STATUS_BADGE} /> },
  { key: 'totalPrice', header: '총 금액', cell: (order) => `${order.totalPrice.toLocaleString()}원` },
  { key: 'createdAt', header: '주문일', cell: (order) => new Date(order.createdAt).toLocaleString() },
]

// 주문마다 아래에 주문 상품 행을 덧붙인다
function OrderItemRows({ order }: { order: Order }) {
  return order.orderItems.map((item, idx) => (
    <TableRow key={`${order.orderId}-${idx}`} className="bg-muted hover:bg-muted">
      <TableCell colSpan={columns.length}>
        <div className="flex justify-between text-sm px-4 py-2">
          <div>
            <div className="font-medium">{item.productName}</div>
            <div className="text-muted-foreground">색상: {item.color}</div>
          </div>
          <div className="text-right">
            <div>
              {item.price.toLocaleString()}원 × {item.quantity}개
            </div>
            <div className="text-muted-foreground">합계: {item.totalPrice.toLocaleString()}원</div>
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
