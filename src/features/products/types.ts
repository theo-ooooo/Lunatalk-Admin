import type { Category } from '@/features/categories/types'
import type { PageResponse } from '@/types/common'

export interface ProductsSearchParams {
  productName?: string
}

export interface ProductListParams extends ProductsSearchParams {
  page: number
  size?: number
}

export interface Product {
  productId: number
  price: number
  name: string
  quantity: number
  visibility: 'VISIBLE' | 'HIDDEN'
  images: ProductImage[]
  colors: string[]
  category: Category | null
}

export type ProductListPageResponse = PageResponse<Product[]>

export interface ProductCreateAndUpdateRequest {
  name: string
  price: number
  quantity: number
  visibility: 'VISIBLE' | 'HIDDEN'
  colors: string[]
  categoryId: number | null
}

export interface ProductFormValues {
  name: string
  price: number
  quantity: number
  visibility: 'VISIBLE' | 'HIDDEN'
  colors: { value: string }[]
  categoryId: number | null
}

export interface ProductPresignedUrlResponse {
  presignedUrl: string
  imageKey: string
}

export interface ProductImage {
  imageKey: string
  imageUrl: string
  imageType: string
}
