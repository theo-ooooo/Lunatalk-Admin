import { useParams } from 'react-router'
import { usePrefetchQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/card'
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
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="상품 정보 수정" description={product.name} backTo="/products" />
      <Card className="px-6">
        <ProductDetailForm product={product} />
        <ProductImageUploader
          productId={product.productId}
          imageType="PRODUCT_THUMBNAIL"
          label="썸네일 이미지 업로드"
          initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_THUMBNAIL')}
          multiple
          onSuccess={refetchProduct}
        />
        <ProductImageUploader
          productId={product.productId}
          imageType="PRODUCT_CONTENT"
          label="상세 이미지 업로드"
          initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_CONTENT')}
          multiple
          onSuccess={refetchProduct}
        />
      </Card>
    </div>
  )
}
