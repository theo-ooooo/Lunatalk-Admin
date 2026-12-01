import { useForm, FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { useCreateProduct } from '../mutations'
import type { ProductFormValues } from '../types'
import ProductFormFields from './ProductFormFields'

export default function ProductCreateForm() {
  const methods = useForm<ProductFormValues>({
    defaultValues: {
      name: '',
      price: 0,
      quantity: 1,
      visibility: 'VISIBLE',
      colors: [{ value: '' }],
      categoryId: null,
    },
  })

  const { mutate: createMutate, isPending } = useCreateProduct()

  const onSubmit = (data: ProductFormValues) => {
    createMutate({ ...data, colors: data.colors.map((c) => c.value) })
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
        <ProductFormFields />
        <Button type="submit" disabled={isPending}>
          상품 등록
        </Button>
      </form>
    </FormProvider>
  )
}
