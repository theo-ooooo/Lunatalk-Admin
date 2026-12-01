import { queryOptions } from '@tanstack/react-query'
import { getProduct, getProducts } from './api'
import type { ProductListParams } from './types'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params: ProductListParams) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (productId: number) => [...productKeys.details(), productId] as const,
}

export const productQueries = {
  list: (params: ProductListParams) =>
    queryOptions({
      queryKey: productKeys.list(params),
      queryFn: () => getProducts(params),
    }),
  detail: (productId: number) =>
    queryOptions({
      queryKey: productKeys.detail(productId),
      queryFn: () => getProduct({ productId }),
    }),
}
