import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { VISIBILITY_OPTIONS } from '@/constants/visibility'
import type { VISIBILITY } from '@/types/common'

interface VisibilitySelectProps {
  id?: string
  value: VISIBILITY | undefined
  onValueChange: (value: VISIBILITY) => void
  disabled?: boolean
}

// 노출 / 비노출 선택
export default function VisibilitySelect({ id, value, onValueChange, disabled }: VisibilitySelectProps) {
  return (
    <Select value={value} onValueChange={(next) => onValueChange(next as VISIBILITY)} disabled={disabled}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder="노출 여부 선택" />
      </SelectTrigger>
      <SelectContent>
        {VISIBILITY_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
