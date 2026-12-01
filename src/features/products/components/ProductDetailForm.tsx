import type { ReactNode } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { ImageOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SectionCard from '@/components/shared/SectionCard'
import DescriptionList from '@/components/shared/DescriptionList'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { toImageUrl } from '@/constants/image'
import type { Product, ProductFormValues } from '../types'
import { useUpdateProduct } from '../mutations'
import ProductDeleteButton from './ProductDeleteButton'
import ProductFormFields from './ProductFormFields'

const FORM_ID = 'product-detail-form'

interface Props {
  product: Product
  // 폼 아래(왼쪽 열)에 놓을 내용 (이미지 업로드 등). <form> 바깥에 렌더링한다
  children?: ReactNode
}

export default function ProductDetailForm({ product, children }: Props) {
  const methods = useForm<ProductFormValues>({
    defaultValues: {
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      visibility: product.visibility,
      colors: product.colors.map((c) => ({ value: c })),
      categoryId: product.category?.categoryId || null,
    },
  })

  const { mutate: updateMutate, isPending } = useUpdateProduct(product.productId)
  const thumbnail = product.images.find((img) => img.imageType === 'PRODUCT_THUMBNAIL')?.imageUrl

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
      <div className="min-w-0 space-y-5 lg:col-span-2">
        <SectionCard title="기본 정보" description="상품명·가격·재고·노출 여부를 수정합니다.">
          <FormProvider {...methods}>
            <form id={FORM_ID} onSubmit={methods.handleSubmit((data) => updateMutate(data))}>
              <ProductFormFields />
            </form>
          </FormProvider>
        </SectionCard>
        {children}
      </div>

      {/* 요약·저장 (넓은 화면에서는 스크롤해도 따라온다) */}
      <aside className="space-y-5 lg:sticky lg:top-20">
        <SectionCard
          title="상품 요약"
          actions={<StatusBadge value={product.visibility} map={VISIBILITY_BADGE} />}
          footer={
            <>
              <ProductDeleteButton productId={product.productId} />
              <Button type="submit" form={FORM_ID} disabled={isPending}>
                {isPending ? '저장 중...' : '변경 사항 저장'}
              </Button>
            </>
          }
        >
          <div className="mb-4 flex items-center gap-3">
            {thumbnail ? (
              <img src={toImageUrl(thumbnail)} alt="" className="size-14 shrink-0 rounded-lg border object-cover" />
            ) : (
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg border bg-muted text-muted-foreground" aria-hidden>
                <ImageOff className="size-5" />
              </div>
            )}
            <p className="min-w-0 text-sm font-medium break-words">{product.name}</p>
          </div>
          <DescriptionList
            items={[
              { label: '상품 ID', value: `#${product.productId}`, className: 'font-mono text-[13px] font-normal' },
              { label: '가격', value: `${product.price.toLocaleString()}원`, className: 'tabular-nums' },
              { label: '재고', value: `${product.quantity.toLocaleString()}개`, className: 'tabular-nums font-normal' },
              { label: '카테고리', value: product.category?.categoryName ?? '-', className: 'font-normal' },
              { label: '이미지', value: `${product.images.length}장`, className: 'tabular-nums font-normal' },
            ]}
          />
        </SectionCard>
      </aside>
    </div>
  )
}
