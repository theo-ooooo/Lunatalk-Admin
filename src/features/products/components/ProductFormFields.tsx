import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Plus, X } from 'lucide-react'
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
    <div className="space-y-5">
      <FormField label="상품명" htmlFor="name" error={errors.name?.message}>
        <Input id="name" {...register('name', { required: '상품명을 입력해주세요.' })} />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="가격" htmlFor="price">
          <div className="relative">
            <Input id="price" type="number" className="pr-8 text-right tabular-nums" {...register('price', { min: 0 })} />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">원</span>
          </div>
        </FormField>

        <FormField label="수량" htmlFor="quantity">
          <div className="relative">
            <Input id="quantity" type="number" className="pr-8 text-right tabular-nums" {...register('quantity', { min: 1 })} />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">개</span>
          </div>
        </FormField>

        <FormField label="노출 여부" htmlFor="visibility">
          <Controller control={control} name="visibility" render={({ field }) => <VisibilitySelect id="visibility" value={field.value} onValueChange={field.onChange} />} />
        </FormField>

        <CategorySelect />
      </div>

      <FormField label="색상">
        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <Input aria-label={`색상 ${index + 1}`} placeholder="예: 블랙" {...register(`colors.${index}.value` as const)} />
              {fields.length > 1 && (
                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} aria-label={`색상 ${index + 1} 삭제`} className="shrink-0 text-muted-foreground hover:text-destructive">
                  <X />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => append({ value: '' })} size="sm">
            <Plus />
            색상 추가
          </Button>
        </div>
      </FormField>
    </div>
  )
}
