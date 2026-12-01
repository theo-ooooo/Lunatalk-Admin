import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { useDeleteCategory } from '../mutations'

interface Props {
  categoryId: number
  categoryName: string
}

export default function CategoryDeleteButton({ categoryId, categoryName }: Props) {
  const { mutateAsync, isPending } = useDeleteCategory()

  return (
    <ConfirmDialog
      trigger={
        <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
          <Trash2 /> 삭제
        </Button>
      }
      title={`‘${categoryName}’ 카테고리를 삭제할까요?`}
      isPending={isPending}
      onConfirm={() => mutateAsync(categoryId)}
    />
  )
}
