import { queryOptions } from '@tanstack/react-query'
import { getInquiries, getInquiryDetail } from './api'
import type { InquiryListParams } from './types'

export const inquiryKeys = {
  all: ['inquiries'] as const,
  lists: () => [...inquiryKeys.all, 'list'] as const,
  list: (params: InquiryListParams) => [...inquiryKeys.lists(), params] as const,
  details: () => [...inquiryKeys.all, 'detail'] as const,
  detail: (inquiryId: number) => [...inquiryKeys.details(), inquiryId] as const,
}

export const inquiryQueries = {
  list: (params: InquiryListParams) =>
    queryOptions({
      queryKey: inquiryKeys.list(params),
      queryFn: () => getInquiries(params),
    }),
  detail: (inquiryId: number) =>
    queryOptions({
      queryKey: inquiryKeys.detail(inquiryId),
      queryFn: () => getInquiryDetail(inquiryId),
    }),
}
