import { Button } from '@/components/ui/button'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { useDeleteExhibition } from '../mutations'

interface Props {
  exhibitionId: number
  exhibitionTitle: string
  // 삭제가 끝난 뒤 할 일 (상세 화면에서는 목록으로 이동)
  onDeleted?: () => void
}

export default function ExhibitionDeleteButton({ exhibitionId, exhibitionTitle, onDeleted }: Props) {
  const { mutateAsync, isPending } = useDeleteExhibition()

  const handleConfirm = async () => {
    await mutateAsync(exhibitionId)
    onDeleted?.()
  }

  return (
    <ConfirmDialog
      trigger={
        <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
          삭제
        </Button>
      }
      title="기획전 삭제"
      description={
        <>
          <strong>{exhibitionTitle}</strong> 기획전을 정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
        </>
      }
      isPending={isPending}
      onConfirm={handleConfirm}
    />
  )
}
