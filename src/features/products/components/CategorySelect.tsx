import { useFormContext } from 'react-hook-form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSuspenseQuery } from '@tanstack/react-query'
import { categoryQueries } from '@/features/categories/queries'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import FormField from '@/components/shared/FormField'
import type { ProductFormValues } from '../types'

export default function CategorySelect() {
  return (
    <FormField label="카테고리">
      {/* 카테고리 목록을 불러오는 동안에도 폼의 나머지는 바로 보이도록 이 영역만 따로 기다린다 */}
      <AsyncBoundary
        pendingFallback={
          <Select disabled>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="카테고리를 불러오는 중입니다..." />
            </SelectTrigger>
          </Select>
        }
        errorMessage="카테고리를 불러오지 못했습니다."
        className="py-2"
      >
        <CategorySelectField />
      </AsyncBoundary>
    </FormField>
  )
}

function CategorySelectField() {
  const { data: categories } = useSuspenseQuery(categoryQueries.list())
  const form = useFormContext<ProductFormValues>()
  const selectedCategoryId = form.watch('categoryId')

  return (
    <Select value={selectedCategoryId?.toString() ?? ''} onValueChange={(value) => form.setValue('categoryId', Number(value))}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="카테고리를 선택하세요" />
      </SelectTrigger>
      <SelectContent>
        {categories.map((category) => (
          <SelectItem key={category.categoryId} value={category.categoryId.toString()}>
            {category.categoryName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
