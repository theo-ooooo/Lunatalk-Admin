import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createInquiryReply, deleteInquiryReply, updateInquiryReply } from './api'
import { inquiryKeys } from './queries'
import type { InquiryReplyCreateRequest, InquiryReplyUpdateRequest } from './types'

// 답변 변경 후 해당 문의 상세와 문의 목록을 갱신한다
function useInvalidateInquiry(inquiryId: number) {
  const queryClient = useQueryClient()

  return () => {
    queryClient.invalidateQueries({ queryKey: inquiryKeys.detail(inquiryId) })
    queryClient.invalidateQueries({ queryKey: inquiryKeys.lists() })
  }
}

export function useCreateInquiryReply(inquiryId: number) {
  const invalidate = useInvalidateInquiry(inquiryId)

  return useMutation({
    mutationFn: (request: InquiryReplyCreateRequest) => createInquiryReply(inquiryId, request),
    onSuccess: () => {
      invalidate()
      toast.success('답변이 등록되었습니다.')
    },
    onError: () => {
      toast.error('답변 등록에 실패했습니다.')
    },
  })
}

export function useUpdateInquiryReply(inquiryId: number) {
  const invalidate = useInvalidateInquiry(inquiryId)

  return useMutation({
    mutationFn: (request: InquiryReplyUpdateRequest) => updateInquiryReply(inquiryId, request),
    onSuccess: () => {
      invalidate()
      toast.success('답변이 수정되었습니다.')
    },
    onError: () => {
      toast.error('답변 수정에 실패했습니다.')
    },
  })
}

export function useDeleteInquiryReply(inquiryId: number) {
  const invalidate = useInvalidateInquiry(inquiryId)

  return useMutation({
    mutationFn: () => deleteInquiryReply(inquiryId),
    onSuccess: () => {
      invalidate()
      toast.success('답변이 삭제되었습니다.')
    },
    onError: () => {
      toast.error('답변 삭제에 실패했습니다.')
    },
  })
}
