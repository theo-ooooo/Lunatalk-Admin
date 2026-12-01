import { useParams } from 'react-router'
import { usePrefetchQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import SectionCard from '@/components/shared/SectionCard'
import PageHeader from '@/components/shared/PageHeader'
import { categoryQueries } from '@/features/categories/queries'
import ProductDetailForm from '../components/ProductDetailForm'
import ProductImageUploader from '../components/ProductImageUploader'
import { productKeys, productQueries } from '../queries'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)

  // 폼 안의 카테고리 선택이 상품 조회를 기다리지 않도록 미리 요청한다
  usePrefetchQuery(categoryQueries.list())
  const { data: product } = useSuspenseQuery(productQueries.detail(productId))
  const queryClient = useQueryClient()

  // 이미지 업로드·삭제 후 상품 상세를 다시 불러온다
  const refetchProduct = () => {
    queryClient.invalidateQueries({ queryKey: productKeys.detail(productId) })
  }

  return (
    <div className="space-y-5">
      <PageHeader title={product.name} description="상품 정보와 이미지를 수정합니다." backTo="/products" backLabel="상품 목록" />
      <ProductDetailForm product={product}>
        <SectionCard title="썸네일 이미지" description="목록과 상품 카드에 쓰이는 대표 이미지입니다.">
          <ProductImageUploader
            productId={product.productId}
            imageType="PRODUCT_THUMBNAIL"
            label="썸네일 이미지 업로드"
            initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_THUMBNAIL')}
            multiple
            onSuccess={refetchProduct}
          />
        </SectionCard>
        <SectionCard title="상세 이미지" description="상품 상세 페이지 본문에 보이는 이미지입니다.">
          <ProductImageUploader
            productId={product.productId}
            imageType="PRODUCT_CONTENT"
            label="상세 이미지 업로드"
            initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_CONTENT')}
            multiple
            onSuccess={refetchProduct}
          />
        </SectionCard>
      </ProductDetailForm>
    </div>
  )
}
