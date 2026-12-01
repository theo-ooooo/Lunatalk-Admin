import { Button } from '@/components/ui/button'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { useDeleteInquiryReply } from '../mutations'

export default function InquiryReplyDeleteButton({ inquiryId }: { inquiryId: number }) {
  const { mutateAsync, isPending } = useDeleteInquiryReply(inquiryId)

  return (
    <ConfirmDialog
      trigger={
        <Button variant="destructive" size="sm" disabled={isPending}>
          답변 삭제
        </Button>
      }
      title="답변 삭제"
      description="답변을 정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
      isPending={isPending}
      onConfirm={() => mutateAsync()}
    />
  )
}
