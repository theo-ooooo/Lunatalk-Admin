import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { toast } from 'sonner'
import { aggregatePaymentStatistics, updateDelivery, updateOrder } from './api'
import { orderKeys } from './queries'
import type { UpdateDeliveryParams, UpdateOrderParams } from './types'

// 주문·배송 변경 후 해당 주문 상세와 주문 목록을 갱신한다
function useInvalidateOrder(orderNumber: string) {
  const queryClient = useQueryClient()

  return () => {
    queryClient.invalidateQueries({ queryKey: orderKeys.detail(orderNumber) })
    queryClient.invalidateQueries({ queryKey: orderKeys.lists() })
  }
}

export function useUpdateOrderStatus(orderNumber: string) {
  const invalidate = useInvalidateOrder(orderNumber)

  return useMutation({
    mutationFn: (data: { orderNumber: string } & UpdateOrderParams) => updateOrder(data),
    onSuccess: () => {
      invalidate()
    },
  })
}

export function useUpdateDelivery(orderNumber: string) {
  const invalidate = useInvalidateOrder(orderNumber)

  return useMutation({
    mutationFn: (data: { deliveryId: number } & UpdateDeliveryParams) => updateDelivery(data),
    onSuccess: () => {
      invalidate()
    },
  })
}

export function useAggregatePaymentStatistics() {
  return useMutation<void, AxiosError<{ message?: string }>, string>({
    mutationFn: (selectedDate: string) => aggregatePaymentStatistics(selectedDate),
    onError: (error) => {
      toast.error(error?.response?.data?.message || '결제 통계 갱신에 실패했습니다.')
    },
  })
}
