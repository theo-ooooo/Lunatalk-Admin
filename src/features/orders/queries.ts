import { queryOptions } from '@tanstack/react-query'
import { omitEmptyParams } from '@/lib/utils'
import { getOrderByOrderNumber, getOrders } from './api'
import type { OrderListParams } from './types'

export const orderKeys = {
  all: ['orders'] as const,
  lists: () => [...orderKeys.all, 'list'] as const,
  list: (params: OrderListParams) => [...orderKeys.lists(), params] as const,
  details: () => [...orderKeys.all, 'detail'] as const,
  detail: (orderNumber: string) => [...orderKeys.details(), orderNumber] as const,
}

export const orderQueries = {
  list: (params: OrderListParams) => {
    // 빈 필터 값은 키·요청 모두에서 제외해 같은 조건이면 같은 캐시를 쓰도록 한다
    const normalized = omitEmptyParams(params) as OrderListParams
    return queryOptions({
      queryKey: orderKeys.list(normalized),
      queryFn: () => getOrders(normalized),
    })
  },
  detail: (orderNumber: string) =>
    queryOptions({
      queryKey: orderKeys.detail(orderNumber),
      queryFn: () => getOrderByOrderNumber(orderNumber),
    }),
}
