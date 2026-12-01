import type { VISIBILITY } from '@/types/common'

export interface Category {
  categoryId: number
  categoryName: string
  status: string
  visibility: VISIBILITY
  productCount?: number
}

export interface CategoryCreateRequest {
  categoryName: string
  visibility: VISIBILITY
}

export interface CategoryUpdateRequest extends CategoryCreateRequest {
  categoryId: number
}
