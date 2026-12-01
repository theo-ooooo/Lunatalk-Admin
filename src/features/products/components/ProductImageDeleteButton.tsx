import { X } from 'lucide-react'
import ConfirmDialog from '@/components/shared/ConfirmDialog'

interface ProductImageDeleteButtonProps {
  onConfirm: () => Promise<void>
}

export default function ProductImageDeleteButton({ onConfirm }: ProductImageDeleteButtonProps) {
  return (
    <ConfirmDialog
      trigger={
        <button
          type="button"
          aria-label="이미지 삭제"
          className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full border bg-background/90 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      }
      title="정말 삭제하시겠습니까?"
      description="이 이미지는 삭제되며 복구할 수 없습니다."
      onConfirm={onConfirm}
    />
  )
}
