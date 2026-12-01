import { queryOptions } from '@tanstack/react-query'
import { getCategories, getCategory } from './api'

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: () => [...categoryKeys.lists()] as const,
  details: () => [...categoryKeys.all, 'detail'] as const,
  detail: (categoryId: number) => [...categoryKeys.details(), categoryId] as const,
}

export const categoryQueries = {
  list: () =>
    queryOptions({
      queryKey: categoryKeys.list(),
      queryFn: getCategories,
      staleTime: 1000 * 60 * 5,
    }),
  detail: (categoryId: number) =>
    queryOptions({
      queryKey: categoryKeys.detail(categoryId),
      queryFn: () => getCategory({ categoryId }),
      staleTime: 1000 * 60 * 5,
    }),
}
