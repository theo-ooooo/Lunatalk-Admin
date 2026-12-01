import { queryOptions } from '@tanstack/react-query'
import { getMemberDetail, getMemberOrders, getMembers } from './api'

export const memberKeys = {
  all: ['members'] as const,
  lists: () => [...memberKeys.all, 'list'] as const,
  list: (page: number) => [...memberKeys.lists(), { page }] as const,
  details: () => [...memberKeys.all, 'detail'] as const,
  detail: (memberId: number) => [...memberKeys.details(), memberId] as const,
  orders: (memberId: number, page: number) => [...memberKeys.detail(memberId), 'orders', { page }] as const,
}

export const memberQueries = {
  list: (page: number) =>
    queryOptions({
      queryKey: memberKeys.list(page),
      queryFn: () => getMembers(page),
    }),
  detail: (memberId: number) =>
    queryOptions({
      queryKey: memberKeys.detail(memberId),
      queryFn: () => getMemberDetail(memberId),
    }),
  orders: (memberId: number, page: number) =>
    queryOptions({
      queryKey: memberKeys.orders(memberId, page),
      queryFn: () => getMemberOrders(memberId, page),
    }),
}
