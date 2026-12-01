import { instance } from '@/lib/api'
import { omitEmptyParams } from '@/lib/utils'
import type { OrderDetail, OrderListPageResponse, OrderListParams, UpdateDeliveryParams, UpdateOrderParams } from './types'

export async function getOrders(params: OrderListParams): Promise<OrderListPageResponse> {
  const { data } = await instance.get('/orders', { params: omitEmptyParams(params) })
  return data.data
}

export async function getOrderByOrderNumber(orderNumber: string): Promise<OrderDetail> {
  const { data } = await instance.get(`/orders/${orderNumber}`)
  return data.data
}

export async function updateOrder({ orderNumber, ...rest }: { orderNumber: string } & UpdateOrderParams): Promise<void> {
  await instance.patch(`/orders/${orderNumber}`, { ...rest })
}

export async function updateDelivery({ deliveryId, ...rest }: { deliveryId: number } & UpdateDeliveryParams): Promise<void> {
  await instance.patch(`/deliveries/${deliveryId}`, { ...rest })
}

export async function aggregatePaymentStatistics(date: string): Promise<void> {
  await instance.post('/admin/payment-statistics/aggregate', undefined, { params: { date } })
}
