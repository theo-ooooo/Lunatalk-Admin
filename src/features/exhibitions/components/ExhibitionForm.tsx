import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SectionCard from '@/components/shared/SectionCard'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import FormField from '@/components/shared/FormField'
import { VISIBILITY } from '@/types/common'
import { useDateTimeInput } from '../hooks/useDateTimeInput'
import { type ExhibitionFormValues, exhibitionSchema } from '../schemas'
import ExhibitionDateTimeInput from './ExhibitionDateTimeInput'
import ExhibitionProductSelector from './ExhibitionProductSelector'

interface ExhibitionFormProps {
  // 수정 폼의 초기값. 첫 렌더에서만 읽는다
  defaultValues?: Partial<ExhibitionFormValues>
  onSubmit: (values: ExhibitionFormValues) => void
  submitLabel: string
  // 제출 중 버튼 문구 (예: '등록 중...')
  pendingLabel?: string
  isSubmitting?: boolean
  // 지정하면 취소 버튼을 보여준다
  onCancel?: () => void
}

// 기획전 등록·수정 공용 폼
export default function ExhibitionForm({ defaultValues, onSubmit, submitLabel, pendingLabel, isSubmitting = false, onCancel }: ExhibitionFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ExhibitionFormValues>({
    resolver: zodResolver(exhibitionSchema),
    defaultValues: {
      title: '',
      description: '',
      visibility: VISIBILITY.VISIBLE,
      productIds: [],
      ...defaultValues,
    },
  })

  const startAt = useDateTimeInput('startAt', setValue, defaultValues?.startAt)
  const endAt = useDateTimeInput('endAt', setValue, defaultValues?.endAt)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <SectionCard title="기본 정보">
        <div className="space-y-5">
          <FormField label="기획전 제목" htmlFor="title" error={errors.title?.message}>
            <Input id="title" {...register('title')} />
          </FormField>

          <FormField label="기획전 설명" htmlFor="description">
            <Textarea id="description" rows={3} {...register('description')} />
          </FormField>

          <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 px-4 py-3">
            <div>
              <Label htmlFor="visibility">노출 여부</Label>
              <p className="mt-0.5 text-xs text-muted-foreground">끄면 쇼핑몰에 보이지 않습니다.</p>
            </div>
            <Controller
              control={control}
              name="visibility"
              render={({ field }) => (
                <Switch id="visibility" checked={field.value === VISIBILITY.VISIBLE} onCheckedChange={(checked) => field.onChange(checked ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN)} />
              )}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="진행 기간">
        <div className="space-y-6">
          <ExhibitionDateTimeInput label="시작일시" date={startAt.date} time={startAt.time} setDate={startAt.setDate} setTime={startAt.setTime} error={errors.startAt?.message} />
          <ExhibitionDateTimeInput label="종료일시" date={endAt.date} time={endAt.time} setDate={endAt.setDate} setTime={endAt.setTime} error={errors.endAt?.message} />
        </div>
      </SectionCard>

      <SectionCard title="전시 상품">
        <Controller
          control={control}
          name="productIds"
          render={({ field, fieldState }) => (
            <ExhibitionProductSelector
              selected={field.value}
              onSelect={(id) => {
                if (!field.value.includes(id)) field.onChange([...field.value, id])
              }}
              onRemove={(id) => field.onChange(field.value.filter((productId) => productId !== id))}
              onClear={() => field.onChange([])}
              error={fieldState.error?.message}
            />
          )}
        />
      </SectionCard>

      {/* 긴 폼이라 저장 버튼을 화면 아래에 붙여 둔다 */}
      <div className="sticky bottom-0 z-10 -mx-4 flex justify-end gap-2 border-t bg-background/90 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            취소
          </Button>
        )}
        <Button type="submit" className="min-w-32" disabled={isSubmitting}>
          {isSubmitting && pendingLabel ? pendingLabel : submitLabel}
        </Button>
      </div>
    </form>
  )
}
