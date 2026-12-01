import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Pencil } from 'lucide-react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useUpdateCategory } from '../mutations'
import { categoryQueries } from '../queries'
import { VISIBILITY } from '@/types/common'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import type { Category } from '../types'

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
      <div className="space-y-4 py-2">
        <div className="space-y-1">
          <Label htmlFor="edit-name">카테고리명</Label>
          <Input id="edit-name" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
        </div>

        <div className="space-y-1">
          <Label htmlFor="edit-visibility">노출 여부</Label>
          <Select value={visibility} onValueChange={(val) => setVisibility(val as VISIBILITY)}>
            <SelectTrigger id="edit-visibility">
              <SelectValue placeholder="노출 여부 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="VISIBLE">노출</SelectItem>
              <SelectItem value="HIDDEN">비노출</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={() => onSave({ categoryName, visibility })} disabled={isPending}>
          저장
        </Button>
      </DialogFooter>
    </>
  )
}
