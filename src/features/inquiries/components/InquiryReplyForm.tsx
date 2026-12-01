import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import SectionCard from '@/components/shared/SectionCard'
import { useCreateInquiryReply, useUpdateInquiryReply } from '../mutations'
import type { InquiryReply } from '../types'

interface Props {
  inquiryId: number
  existingReply?: InquiryReply | null
}

export default function InquiryReplyForm({ inquiryId, existingReply }: Props) {
  const [content, setContent] = useState(existingReply?.content || '')
  const createMutation = useCreateInquiryReply(inquiryId)
  const updateMutation = useUpdateInquiryReply(inquiryId)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    if (existingReply) {
      updateMutation.mutate({ content })
    } else {
      createMutation.mutate({ content })
      setContent('')
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending

  return (
    <form onSubmit={handleSubmit}>
      <SectionCard
        title={existingReply ? '답변 수정' : '답변 작성'}
        description={existingReply ? '등록된 답변 내용을 수정합니다.' : '고객에게 보낼 답변을 작성합니다.'}
        footer={
          <Button type="submit" disabled={isPending || !content.trim()} className="min-w-28">
            {isPending ? (
              <>
                <Spinner className="text-current" />
                처리 중...
              </>
            ) : existingReply ? (
              '답변 수정'
            ) : (
              '답변 등록'
            )}
          </Button>
        }
      >
        <Label htmlFor="inquiry-reply" className="sr-only">
          {existingReply ? '수정할 답변 내용' : '답변 내용'}
        </Label>
        <Textarea id="inquiry-reply" value={content} onChange={(e) => setContent(e.target.value)} placeholder="답변 내용을 입력하세요" rows={8} disabled={isPending} required />
      </SectionCard>
    </form>
  )
}
