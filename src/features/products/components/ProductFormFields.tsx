import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import FormField from '@/components/shared/FormField'
import VisibilitySelect from '@/components/shared/VisibilitySelect'
import type { ProductFormValues } from '../types'
import CategorySelect from './CategorySelect'

// 상품 등록·수정 폼이 함께 쓰는 입력 칸. FormProvider 안에서 쓴다
export default function ProductFormFields() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductFormValues>()

  const { fields, append, remove } = useFieldArray({ control, name: 'colors' })

  return (
    <>
      <FormField label="상품명" htmlFor="name" error={errors.name?.message}>
        <Input id="name" {...register('name', { required: '상품명을 입력해주세요.' })} />
      </FormField>

      <FormField label="가격" htmlFor="price">
        <Input id="price" type="number" {...register('price', { min: 0 })} />
      </FormField>

      <FormField label="수량" htmlFor="quantity">
        <Input id="quantity" type="number" {...register('quantity', { min: 1 })} />
      </FormField>

      <FormField label="노출 여부" htmlFor="visibility">
        <Controller control={control} name="visibility" render={({ field }) => <VisibilitySelect id="visibility" value={field.value} onValueChange={field.onChange} />} />
      </FormField>

      <CategorySelect />

      <FormField label="색상">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 mb-2">
            <Input aria-label={`색상 ${index + 1}`} {...register(`colors.${index}.value` as const)} />
            {fields.length > 1 && (
              <Button type="button" variant="destructive" onClick={() => remove(index)} size="sm">
                삭제
              </Button>
            )}
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => append({ value: '' })} size="sm">
          + 색상 추가
        </Button>
      </FormField>
    </>
  )
}
