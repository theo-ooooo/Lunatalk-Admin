import type { Product, ProductImage } from '@/features/products/types'

export interface Exhibition {
  exhibitionId: number
  title: string
  description: string
  visibility: string
  startAt: Date
  endAt: Date
  products: ExhibitionProduct[]
}

// 기획전 응답의 상품 이미지는 imageUrl 대신 S3 경로(imagePath)를 내려준다
export interface ExhibitionProductImage extends Partial<ProductImage> {
  imagePath: string
}

export interface ExhibitionProduct {
  product: Omit<Product, 'images'> & { images: ExhibitionProductImage[] }
  sortOrder: number
}

export interface CreateExhibitionRequest {
  title: string
  description: string
  visibility: string
  startAt: Date
  endAt: Date
  productIds: number[]
}
