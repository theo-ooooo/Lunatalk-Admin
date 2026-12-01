import { queryOptions } from '@tanstack/react-query'
import { productQueries } from '@/features/products/queries'
import { getExhibition, getExhibitions } from './api'

export const exhibitionKeys = {
  all: ['exhibitions'] as const,
  lists: () => [...exhibitionKeys.all, 'list'] as const,
  list: () => [...exhibitionKeys.lists()] as const,
  details: () => [...exhibitionKeys.all, 'detail'] as const,
  detail: (exhibitionId: number) => [...exhibitionKeys.details(), exhibitionId] as const,
}

export const exhibitionQueries = {
  list: () =>
    queryOptions({
      queryKey: exhibitionKeys.list(),
      queryFn: getExhibitions,
    }),
  detail: (exhibitionId: number) =>
    queryOptions({
      queryKey: exhibitionKeys.detail(exhibitionId),
      queryFn: () => getExhibition(exhibitionId),
    }),
  // 기획전에 담을 상품 선택 목록 (상품 목록 캐시를 그대로 공유한다)
  productOptions: () => productQueries.list({ page: 0, size: 1000 }),
}
