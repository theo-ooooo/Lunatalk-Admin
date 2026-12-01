import { queryOptions } from '@tanstack/react-query'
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
      enabled: !!exhibitionId,
    }),
}
