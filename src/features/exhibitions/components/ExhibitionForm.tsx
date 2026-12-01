import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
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
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <FormField label="기획전 제목" htmlFor="title" error={errors.title?.message}>
            <Input id="title" {...register('title')} />
          </FormField>

          <FormField label="기획전 설명" htmlFor="description">
            <Textarea id="description" {...register('description')} />
          </FormField>

          <div className="flex items-center justify-between">
            <Label htmlFor="visibility">노출 여부</Label>
            <Controller
              control={control}
              name="visibility"
              render={({ field }) => (
                <Switch id="visibility" checked={field.value === VISIBILITY.VISIBLE} onCheckedChange={(checked) => field.onChange(checked ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN)} />
              )}
            />
          </div>

          <ExhibitionDateTimeInput label="시작일시" date={startAt.date} time={startAt.time} setDate={startAt.setDate} setTime={startAt.setTime} error={errors.startAt?.message} />

          <ExhibitionDateTimeInput label="종료일시" date={endAt.date} time={endAt.time} setDate={endAt.setDate} setTime={endAt.setTime} error={errors.endAt?.message} />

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
        </CardContent>

        <CardFooter className="justify-end gap-2 mt-6">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
              취소
            </Button>
          )}
          <Button type="submit" className="w-32" disabled={isSubmitting}>
            {isSubmitting && pendingLabel ? pendingLabel : submitLabel}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
