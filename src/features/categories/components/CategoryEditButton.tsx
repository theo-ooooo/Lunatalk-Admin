import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Pencil } from 'lucide-react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useUpdateCategory } from '../mutations'
import { categoryQueries } from '../queries'
import { VISIBILITY } from '@/types/common'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import type { Category } from '../types'
import CategoryFormFields from './CategoryFormFields'

interface Props {
  categoryId: number
}

export default function CategoryEditButton({ categoryId }: Props) {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateCategory()

  const handleSave = (values: Pick<Category, 'categoryName' | 'visibility'>) => {
    mutate({ categoryId, ...values })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <Pencil className="w-4 h-4" /> 수정
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>카테고리 수정</DialogTitle>
        </DialogHeader>

        {/* 다이얼로그가 열릴 때만 상세를 조회하고, 로딩·오류도 다이얼로그 안에서만 표시한다 */}
        <AsyncBoundary loadingMessage="카테고리 정보를 불러오는 중입니다..." className="py-8">
          <CategoryEditForm categoryId={categoryId} isPending={isPending} onSave={handleSave} />
        </AsyncBoundary>
      </DialogContent>
    </Dialog>
  )
}

interface CategoryEditFormProps {
  categoryId: number
  isPending: boolean
  onSave: (values: Pick<Category, 'categoryName' | 'visibility'>) => void
}

function CategoryEditForm({ categoryId, isPending, onSave }: CategoryEditFormProps) {
  const { data: category } = useSuspenseQuery(categoryQueries.detail(categoryId))
  const [categoryName, setCategoryName] = useState(category.categoryName)
  const [visibility, setVisibility] = useState<VISIBILITY>(category.visibility)

  // 캐시가 오래돼 다시 받아온 값이 도착하면 폼을 갱신한다
  useEffect(() => {
    setCategoryName(category.categoryName)
    setVisibility(category.visibility)
  }, [category])

  return (
    <>
      <CategoryFormFields idPrefix="edit-category" categoryName={categoryName} onCategoryNameChange={setCategoryName} visibility={visibility} onVisibilityChange={setVisibility} />

      <DialogFooter>
        <Button onClick={() => onSave({ categoryName, visibility })} disabled={isPending}>
          저장
        </Button>
      </DialogFooter>
    </>
  )
}
