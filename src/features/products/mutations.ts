import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { createProduct, deleteProduct, updateProduct } from './api'
import { productKeys } from './queries'
import type { ProductCreateAndUpdateRequest, ProductFormValues } from './types'

// 생성·삭제 성공 시 목록으로 이동하고 상품 캐시를 무효화한다
function useRedirectToProductList() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return () => {
    navigate('/products')
    queryClient.invalidateQueries({ queryKey: productKeys.all })
  }
}

export function useCreateProduct() {
  const redirectOnSuccess = useRedirectToProductList()

  return useMutation({
    mutationFn: createProduct,
    onSuccess: redirectOnSuccess,
  })
}

export function useUpdateProduct(productId?: number) {
  const queryClient = useQueryClient()

  return useMutation<void, Error, ProductFormValues>({
    mutationFn: async (data: ProductFormValues) => {
      if (!productId) return

      const updatedData: ProductCreateAndUpdateRequest = {
        ...data,
        colors: data.colors.map((c) => c.value),
      }
      return updateProduct({ ...updatedData, productId })
    },
    onSuccess: () => {
      toast.success('상품이 수정되었습니다.')
      queryClient.invalidateQueries({ queryKey: productKeys.all })
    },
  })
}

export function useDeleteProduct(productId?: number) {
  const redirectOnSuccess = useRedirectToProductList()

  return useMutation({
    mutationFn: async () => {
      if (!productId) return
      await deleteProduct({ productId })
    },
    onSuccess: redirectOnSuccess,
  })
}
