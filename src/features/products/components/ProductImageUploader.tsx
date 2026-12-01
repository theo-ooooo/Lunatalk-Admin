import { useState, useCallback, useEffect, useRef } from 'react'
import { ImageUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { getPresignedUrl, uploadCompleteImage, uploadToPresignedUrl, deleteImage } from '../api'
import type { ProductImage } from '../types'
import { toImageUrl } from '@/constants/image'
import ProductImageDeleteButton from './ProductImageDeleteButton'

interface Props {
  productId: number
  imageType: 'PRODUCT_CONTENT' | 'PRODUCT_THUMBNAIL'
  label: string
  initialImages?: ProductImage[]
  multiple?: boolean
  onSuccess?: () => void
}

export default function ProductImageUploader({ productId, imageType, label, initialImages = [], multiple = false, onSuccess }: Props) {
  const [previews, setPreviews] = useState<ProductImage[]>(initialImages)
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setPreviews(initialImages)
  }, [initialImages])

  const getImageFileExtension = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'jpg':
      case 'jpeg':
        return 'JPG'
      case 'png':
        return 'PNG'
      case 'webp':
        return 'WEBP'
      default:
        return 'UNKNOWN'
    }
  }

  const handleUploadFiles = async (files: File[]) => {
    try {
      setUploading(true)
      for (const file of files) {
        const extension = getImageFileExtension(file)
        const { presignedUrl, imageKey } = await getPresignedUrl({
          productId,
          imageType,
          imageFileExtension: extension,
        })
        await uploadToPresignedUrl({ presignedUrl, file })
        await uploadCompleteImage({ imageKey })
      }
      onSuccess?.()
      if (inputRef.current) inputRef.current.value = ''
    } catch (err) {
      console.error('업로드 실패:', err)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (imageKey: string) => {
    try {
      await deleteImage({ imageKey })
      setPreviews((prev) => prev.filter((img) => img.imageKey !== imageKey))
      onSuccess?.()
    } catch (err) {
      console.error('이미지 삭제 실패:', err)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? [])
    void handleUploadFiles(selected)
  }

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'))
    void handleUploadFiles(files)
  }, [])

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  return (
    <div className="space-y-4">
      <div
        className={`flex flex-col items-center gap-3 rounded-lg border border-dashed bg-muted/30 px-4 py-6 text-center transition-colors ${uploading ? 'cursor-not-allowed opacity-50' : 'hover:bg-muted/60'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="flex size-9 items-center justify-center rounded-md border bg-card text-muted-foreground shadow-xs" aria-hidden>
          <ImageUp className="size-4" />
        </div>
        <p className="text-sm text-muted-foreground">이미지를 끌어다 놓거나 파일을 선택하세요.</p>
        <Input type="file" accept="image/*" aria-label={label} multiple={multiple} onChange={handleChange} ref={inputRef} disabled={uploading} className="max-w-xs bg-card" />
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 xl:grid-cols-5">
          {previews.map((img) => (
            <div key={img.imageKey} className="group relative">
              <img src={toImageUrl(img.imageUrl)} alt="" loading="lazy" className="aspect-square w-full rounded-md border object-cover" />
              <ProductImageDeleteButton onConfirm={() => handleDelete(img.imageKey)} />
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <p role="status" className="text-sm text-muted-foreground">
          업로드 중입니다...
        </p>
      )}
    </div>
  )
}
