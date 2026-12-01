import { useForm, FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import type { Product, ProductFormValues } from '../types'
import { useUpdateProduct } from '../mutations'
import ProductDeleteButton from './ProductDeleteButton'
import ProductFormFields from './ProductFormFields'

export default function ProductDetailForm({ product }: { product: Product }) {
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

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit((data) => updateMutate(data))} className="space-y-4">
        <div className="flex gap-3 justify-end sticky top-0 right-0">
          <Button type="submit" disabled={isPending}>
            저장
          </Button>
          <ProductDeleteButton productId={product.productId} />
        </div>
        <ProductFormFields />
      </form>
    </FormProvider>
  )
}
