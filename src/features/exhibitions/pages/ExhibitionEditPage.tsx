import { useParams, useNavigate } from 'react-router'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { usePrefetchQuery, useSuspenseQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { VISIBILITY } from '@/types/common'
import { useDateTimeInput } from '../hooks/useDateTimeInput'
import ExhibitionProductSelector from '../components/ExhibitionProductSelector'
import { type ExhibitionFormValues, exhibitionSchema } from '../schemas'
import ExhibitionDateTimeInput from '../components/ExhibitionDateTimeInput'
import { exhibitionQueries } from '../queries'
import { useUpdateExhibition } from '../mutations'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가, 상품 선택 목록은 선택 영역 자체 경계가 담당한다
export default function ExhibitionEditPage() {
  const { exhibitionId } = useParams<{ exhibitionId: string }>()
  const navigate = useNavigate()

  // 상품 선택 목록을 기획전 조회와 동시에 요청한다
  usePrefetchQuery(exhibitionQueries.productOptions())
  const { data: exhibition } = useSuspenseQuery(exhibitionQueries.detail(Number(exhibitionId)))

  // 조회가 끝난 뒤 렌더링되므로 첫 렌더부터 기획전 값으로 초기화한다
  const [visible, setVisible] = useState(exhibition.visibility === 'VISIBLE')
  const [productIds, setProductIds] = useState<number[]>(() => exhibition.products.map((p) => p.product.productId))

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ExhibitionFormValues>({
    resolver: zodResolver(exhibitionSchema),
    defaultValues: {
      title: exhibition.title,
      description: exhibition.description,
      visibility: visible ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN,
    },
  })

  const { date: startDate, time: startTime, setDate: setStartDate, setTime: setStartTime } = useDateTimeInput('startAt', setValue, new Date(exhibition.startAt))
  const { date: endDate, time: endTime, setDate: setEndDate, setTime: setEndTime } = useDateTimeInput('endAt', setValue, new Date(exhibition.endAt))

  const updateMutation = useUpdateExhibition(Number(exhibitionId))

  // 기획전 데이터가 다시 조회되어 바뀌면 폼을 갱신한다
  useEffect(() => {
    setValue('title', exhibition.title)
    setValue('description', exhibition.description)
    setValue('visibility', exhibition.visibility === 'VISIBLE' ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN)
    setVisible(exhibition.visibility === 'VISIBLE')

    const startDate = new Date(exhibition.startAt)
    const endDate = new Date(exhibition.endAt)

    setStartDate(startDate)
    setStartTime(startDate.toTimeString().slice(0, 5))
    setEndDate(endDate)
    setEndTime(endDate.toTimeString().slice(0, 5))

    const ids = exhibition.products.map((p) => p.product.productId)
    setProductIds(ids)
  }, [exhibition, setValue, setStartDate, setStartTime, setEndDate, setEndTime])

  const handleSelectProduct = (id: number) => {
    if (!productIds.includes(id)) setProductIds((prev) => [...prev, id])
  }

  const handleRemoveProduct = (id: number) => {
    setProductIds((prev) => prev.filter((pid) => pid !== id))
  }

  // visible 상태가 변경될 때 setValue 호출
  useEffect(() => {
    setValue('visibility', visible ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN)
  }, [visible, setValue])

  const onSubmit = (data: ExhibitionFormValues) => {
    updateMutation.mutate(data)
  }

  // watch for visibility / productIds changes
  useEffect(() => {
    setValue('productIds', productIds, { shouldValidate: true })
  }, [productIds, setValue])

  return (
    <Card className="max-w-3xl mx-auto mt-10">
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">✏️ 기획전 수정</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">기획전 제목</Label>
            <Input id="title" {...register('title' as const)} />
            <p className="text-destructive text-sm">{errors.title?.message}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">기획전 설명</Label>
            <Textarea id="description" {...register('description' as const)} />
          </div>

          <div className="flex items-center justify-between">
            <Label>노출 여부</Label>
            <Switch checked={visible} onCheckedChange={setVisible} />
          </div>

          <ExhibitionDateTimeInput label="시작일시" date={startDate} time={startTime} setDate={setStartDate} setTime={setStartTime} error={errors.startAt?.message} />

          <ExhibitionDateTimeInput label="종료일시" date={endDate} time={endTime} setDate={setEndDate} setTime={setEndTime} error={errors.endAt?.message} />

          <ExhibitionProductSelector selected={productIds} onSelect={handleSelectProduct} onRemove={handleRemoveProduct} onClear={() => setProductIds([])} error={errors.productIds?.message} />
        </CardContent>

        <CardFooter className="justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(`/exhibitions/${exhibitionId}`)}>
            취소
          </Button>
          <Button type="submit" className="w-32" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? '수정 중...' : '기획전 수정'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
