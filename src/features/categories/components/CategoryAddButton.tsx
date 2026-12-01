import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useCreateCategory } from '../mutations'
import CategoryFormFields from './CategoryFormFields'
import { VISIBILITY } from '@/types/common'

export default function CategoryAddButton() {
  const [open, setOpen] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [visibility, setVisibility] = useState<VISIBILITY>(VISIBILITY.HIDDEN)

  const { mutate, isPending } = useCreateCategory()

  const handleOnClick = () => {
    mutate({ categoryName, visibility })
    setOpen(false)
    setVisibility(VISIBILITY.HIDDEN)
    setCategoryName('')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-1">
          <Plus className="w-4 h-4" /> 카테고리 추가
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>카테고리 추가</DialogTitle>
        </DialogHeader>

        <CategoryFormFields
          idPrefix="add-category"
          categoryName={categoryName}
          onCategoryNameChange={setCategoryName}
          visibility={visibility}
          onVisibilityChange={setVisibility}
          namePlaceholder="예: 액세서리"
        />

        <DialogFooter>
          <Button onClick={handleOnClick} disabled={isPending}>
            추가
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
