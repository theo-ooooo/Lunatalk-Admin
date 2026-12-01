import { instance } from '@/lib/api'
import { omitEmptyParams } from '@/lib/utils'
import type { Inquiry, InquiryListPageResponse, InquiryListParams, InquiryReplyCreateRequest, InquiryReplyUpdateRequest } from './types'

export async function getInquiries(params: InquiryListParams): Promise<InquiryListPageResponse> {
  const { data } = await instance.get('/inquiries/admin', {
    params: omitEmptyParams({
      type: params.type,
      status: params.status,
      memberUsername: params.memberUsername,
      'pageable.page': params.page,
      'pageable.size': params.size || 10,
    }),
  })
  return data.data
}

export async function getInquiryDetail(inquiryId: number): Promise<Inquiry> {
  const { data } = await instance.get(`/inquiries/${inquiryId}`)
  return data.data
}

export async function createInquiryReply(inquiryId: number, request: InquiryReplyCreateRequest): Promise<Inquiry> {
  const { data } = await instance.post(`/inquiries/${inquiryId}/reply`, request)
  return data.data
}

export async function updateInquiryReply(inquiryId: number, request: InquiryReplyUpdateRequest): Promise<Inquiry> {
  const { data } = await instance.put(`/inquiries/${inquiryId}/reply`, request)
  return data.data
}

export async function deleteInquiryReply(inquiryId: number): Promise<void> {
  await instance.delete(`/inquiries/${inquiryId}/reply`)
}
