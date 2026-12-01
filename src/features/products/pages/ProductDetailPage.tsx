import { useParams } from 'react-router'
import { useProductQuery } from '../hooks/query/useProductQuery'
import { isAxiosError } from 'axios'
import ProductDetailForm from '../components/ProductDetailForm'
import ProductImageUploader from '../components/ProductImageUploader'
import { useQueryClient } from '@tanstack/react-query'
import { productsKey } from '@/lib/constants/queryKeys/products'
import LoadingState from '@/components/feedback/LoadingState'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()

  const productId = Number(id)

  const { product, isPending, isError, error, refetch } = useProductQuery(productId)
  const queryClient = useQueryClient()

  const productInvalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: productsKey.detail(productId) })
  }

  if (isPending) {
    return <LoadingState message="상품 정보를 불러오는 중입니다..." />
  }

  if (isError || !product) {
    const notFound = isAxiosError(error) && error.response?.status === 404
    return (
      <div className="p-6 space-y-3 text-sm">
        <p>{notFound ? '존재하지 않는 상품입니다.' : '상품 정보를 불러오지 못했습니다.'}</p>
        {!notFound && (
          <button type="button" className="underline" onClick={() => refetch()}>
            다시 시도
          </button>
        )}
      </div>
    )
  }

  return (
        <div className="bg-white p-6">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">상품 정보 수정</h2>
          </div>
          <ProductDetailForm product={product} />
          <ProductImageUploader
            productId={product.productId}
            imageType="PRODUCT_THUMBNAIL"
            label="썸네일 이미지 업로드"
            initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_THUMBNAIL')}
            multiple
            onSuccess={() => {
              productInvalidateQueries()
            }}
          />
          <ProductImageUploader
            productId={product.productId}
            imageType="PRODUCT_CONTENT"
            label="상세 이미지 업로드"
            initialImages={product.images.filter((img) => img.imageType === 'PRODUCT_CONTENT')}
            multiple
            onSuccess={() => {
              productInvalidateQueries()
            }}
          />
        </div>
  )
}
