import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import SectionCard from '@/components/shared/SectionCard'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import type { OrderDetail, Delivery } from '../../types'
import { Link } from 'react-router'
import { useUpdateDelivery, useUpdateOrderStatus } from '../../mutations'
import dayjs from 'dayjs'
import { COURIER_COMPANIES, DELIVERY_STATUSES, ORDER_STATUSES, ORDER_STATUS_BADGE, toOrderStatusValue } from '../../constants'
import { Truck } from 'lucide-react'
import { Label } from '@/components/ui/label'
import DescriptionList from '@/components/shared/DescriptionList'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'

interface Props {
  orderDetail: OrderDetail
}

export default function OrderDetailSection({ orderDetail }: Props) {
  // 응답은 한글 상태라 Select 값(enum 이름)으로 바꿔서 들고 있는다
  const [orderStatus, setOrderStatus] = useState(() => toOrderStatusValue(orderDetail.status))
  const [deliveries, setDeliveries] = useState(orderDetail.deliveries)

  useEffect(() => {
    setOrderStatus(toOrderStatusValue(orderDetail.status))
  }, [orderDetail.status])

  const { mutate: orderMutate, isPending: isOrderPending } = useUpdateOrderStatus(orderDetail.orderNumber)
  const { mutate: deliveryMutate, isPending: isDeliveryPending } = useUpdateDelivery(orderDetail.orderNumber)

  const handleOrderStatusSave = () => {
    // API는 영어 status를 받으므로 그대로 전달
    orderMutate({ orderNumber: orderDetail.orderNumber, status: orderStatus })
  }

  const handleFieldChange = (deliveryId: number, field: keyof Delivery, value: string) => {
    setDeliveries((prev) => prev.map((d) => (d.deliveryId === deliveryId ? { ...d, [field]: value } : d)))
  }

  const handleDeliverySave = (deliveryId: number) => {
    const updated = deliveries.find((d) => d.deliveryId === deliveryId)
    if (updated) {
      deliveryMutate({ deliveryId: updated.deliveryId, trackingNumber: updated.trackingNumber, courierCompany: updated.courierCompany, status: updated.status })
    }
  }

  const itemsTotal = orderDetail.orderItems.reduce((sum, item) => sum + item.totalPrice, 0)
  const itemCount = orderDetail.orderItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
      {/* 오른쪽: 주문 요약·상태 변경 (모바일에서는 맨 위) */}
      <div className="space-y-5 lg:sticky lg:top-20 lg:col-start-3 lg:row-start-1">
        <SectionCard
          title="주문 요약"
          actions={<StatusBadge value={toOrderStatusValue(orderDetail.status) || orderDetail.status} map={ORDER_STATUS_BADGE} />}
          footer={
            <Button onClick={handleOrderStatusSave} disabled={isOrderPending}>
              {isOrderPending ? '저장 중...' : '상태 저장'}
            </Button>
          }
        >
          <DescriptionList
            items={[
              { label: '주문번호', value: <span className="font-mono text-[13px]">{orderDetail.orderNumber}</span> },
              {
                label: '회원',
                value: (
                  <Link to={`/members/${orderDetail.member.memberId}`} className="text-brand underline-offset-4 hover:underline">
                    {orderDetail.member.nickname || orderDetail.member.username}
                  </Link>
                ),
              },
              { label: '주문일시', value: dayjs(orderDetail.createdAt).format('YYYY-MM-DD HH:mm:ss'), className: 'tabular-nums font-normal' },
            ]}
          />

          <div className="mt-4 space-y-2">
            <Label htmlFor="order-status">주문 상태</Label>
            <Select disabled={isOrderPending} value={orderStatus} onValueChange={setOrderStatus}>
              <SelectTrigger id="order-status" className="w-full">
                <SelectValue placeholder="주문 상태 선택" />
              </SelectTrigger>
              <SelectContent>
                {ORDER_STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </SectionCard>

        <SectionCard title="결제 금액">
          <DescriptionList
            items={[
              { label: `상품 합계 (${itemCount}개)`, value: `${itemsTotal.toLocaleString()}원`, className: 'tabular-nums font-normal' },
              { label: '총 결제 금액', value: <span className="text-base font-semibold">{orderDetail.totalPrice.toLocaleString()}원</span>, className: 'tabular-nums' },
            ]}
          />
        </SectionCard>
      </div>

      {/* 왼쪽: 주문 상품·배송 */}
      <div className="min-w-0 space-y-5 lg:col-span-2 lg:row-start-1">
        <SectionCard title="주문 상품" description={`${orderDetail.orderItems.length}개 품목`} contentClassName="p-0 sm:p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead className="border-b bg-muted/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 text-left font-medium sm:px-5">상품명</th>
                  <th className="px-3 py-2.5 text-left font-medium">색상</th>
                  <th className="px-3 py-2.5 text-right font-medium">수량</th>
                  <th className="px-3 py-2.5 text-right font-medium">단가</th>
                  <th className="px-4 py-2.5 text-right font-medium sm:px-5">금액</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orderDetail.orderItems.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium sm:px-5">{item.productName}</td>
                    <td className="px-3 py-3 text-muted-foreground">{item.color}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{item.quantity}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">{item.price.toLocaleString()}원</td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums sm:px-5">{item.totalPrice.toLocaleString()}원</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {deliveries.length === 0 ? (
          <SectionCard title="배송 정보">
            <EmptyState variant="plain" icon={Truck} title="등록된 배송 정보가 없습니다" className="py-6" />
          </SectionCard>
        ) : (
          deliveries.map((delivery, index) => (
            <SectionCard
              key={delivery.deliveryId}
              title={deliveries.length > 1 ? `배송 정보 ${index + 1}` : '배송 정보'}
              footer={
                <Button variant="outline" onClick={() => handleDeliverySave(delivery.deliveryId)} disabled={isDeliveryPending}>
                  배송 정보 저장
                </Button>
              }
            >
              <DescriptionList
                items={[
                  { label: '수령인', value: delivery.receiverName },
                  { label: '연락처', value: delivery.receiverPhone, className: 'tabular-nums' },
                  {
                    label: '주소',
                    value: (
                      <>
                        <span className="text-muted-foreground">({delivery.zipcode})</span> {delivery.addressLine1} {delivery.addressLine2}
                      </>
                    ),
                    className: 'font-normal',
                  },
                  { label: '배송 메시지', value: delivery.message ?? '-', className: 'font-normal' },
                ]}
              />

              <div className="mt-5 grid gap-4 border-t pt-5 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor={`courier-${delivery.deliveryId}`}>택배사</Label>
                  <Select value={delivery.courierCompany || ''} onValueChange={(value) => handleFieldChange(delivery.deliveryId, 'courierCompany', value)}>
                    <SelectTrigger id={`courier-${delivery.deliveryId}`} className="w-full">
                      <SelectValue placeholder="택배사 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {COURIER_COMPANIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`tracking-${delivery.deliveryId}`}>운송장 번호</Label>
                  <Input
                    id={`tracking-${delivery.deliveryId}`}
                    disabled={isDeliveryPending}
                    value={delivery.trackingNumber || ''}
                    onChange={(e) => handleFieldChange(delivery.deliveryId, 'trackingNumber', e.target.value)}
                    className="font-mono"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`delivery-status-${delivery.deliveryId}`}>배송 상태</Label>
                  <Select disabled={isDeliveryPending} value={delivery.status} onValueChange={(value) => handleFieldChange(delivery.deliveryId, 'status', value)}>
                    <SelectTrigger id={`delivery-status-${delivery.deliveryId}`} className="w-full">
                      <SelectValue placeholder="배송 상태 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {DELIVERY_STATUSES.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </SectionCard>
          ))
        )}
      </div>
    </div>
  )
}
