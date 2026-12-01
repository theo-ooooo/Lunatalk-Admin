import ConfirmDialog from '@/components/shared/ConfirmDialog'

interface ProductImageDeleteButtonProps {
  onConfirm: () => Promise<void>
}

export default function ProductImageDeleteButton({ onConfirm }: ProductImageDeleteButtonProps) {
  return (
    <ConfirmDialog
      trigger={
        <button type="button" aria-label="이미지 삭제" className="absolute top-1 right-1 bg-white text-red-500 rounded-full px-2 text-xs shadow hover:bg-red-50">
          ✕
        </button>
      }
      title="정말 삭제하시겠습니까?"
      description="이 이미지는 삭제되며 복구할 수 없습니다."
      onConfirm={onConfirm}
    />
  )
}
