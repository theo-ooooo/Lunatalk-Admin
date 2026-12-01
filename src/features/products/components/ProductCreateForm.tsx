import { useForm, FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import SectionCard from '@/components/shared/SectionCard'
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
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <SectionCard
          title="기본 정보"
          description="이미지는 등록 후 상세 화면에서 올릴 수 있습니다."
          footer={
            <Button type="submit" disabled={isPending}>
              {isPending ? '등록 중...' : '상품 등록'}
            </Button>
          }
        >
          <ProductFormFields />
        </SectionCard>
      </form>
    </FormProvider>
  )
}
