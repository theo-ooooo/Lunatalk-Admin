import { Input } from '@/components/ui/input'
import FormField from '@/components/shared/FormField'
import VisibilitySelect from '@/components/shared/VisibilitySelect'
import type { VISIBILITY } from '@/types/common'

interface Props {
  // 추가·수정 다이얼로그가 함께 열려도 label 연결이 겹치지 않도록 id 앞에 붙인다
  idPrefix: string
  categoryName: string
  onCategoryNameChange: (name: string) => void
  visibility: VISIBILITY
  onVisibilityChange: (visibility: VISIBILITY) => void
  namePlaceholder?: string
}

// 카테고리 추가·수정 다이얼로그가 함께 쓰는 입력 칸
export default function CategoryFormFields({ idPrefix, categoryName, onCategoryNameChange, visibility, onVisibilityChange, namePlaceholder }: Props) {
  return (
    <div className="space-y-4 py-2">
      <FormField label="카테고리명" htmlFor={`${idPrefix}-name`}>
        <Input id={`${idPrefix}-name`} value={categoryName} onChange={(e) => onCategoryNameChange(e.target.value)} placeholder={namePlaceholder} />
      </FormField>
      <FormField label="노출 여부" htmlFor={`${idPrefix}-visibility`}>
        <VisibilitySelect id={`${idPrefix}-visibility`} value={visibility} onValueChange={onVisibilityChange} />
      </FormField>
    </div>
  )
}
