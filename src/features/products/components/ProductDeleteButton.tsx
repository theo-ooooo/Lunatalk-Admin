import { Button } from '@/components/ui/button'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { useDeleteProduct } from '../mutations'

export default function ProductDeleteButton({ productId }: { productId: number }) {
  const { mutateAsync, isPending } = useDeleteProduct(productId)

  return (
    <ConfirmDialog
      trigger={
        <Button type="button" variant="ghost" className="mr-auto text-destructive hover:bg-destructive/10 hover:text-destructive">
          상품 삭제
        </Button>
      }
      title="정말 삭제하시겠습니까?"
      description="삭제한 상품은 복구할 수 없습니다."
      isPending={isPending}
      onConfirm={() => mutateAsync()}
    />
  )
}
