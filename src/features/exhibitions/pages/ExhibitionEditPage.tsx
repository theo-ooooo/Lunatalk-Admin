import { useNavigate, useParams } from 'react-router'
import { usePrefetchQuery, useSuspenseQuery } from '@tanstack/react-query'
import PageHeader from '@/components/shared/PageHeader'
import ExhibitionForm from '../components/ExhibitionForm'
import { exhibitionQueries } from '../queries'
import { useUpdateExhibition } from '../mutations'
import { toExhibitionFormValues } from '../schemas'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가, 상품 선택 목록은 선택 영역 자체 경계가 담당한다
export default function ExhibitionEditPage() {
  const { exhibitionId } = useParams<{ exhibitionId: string }>()
  const id = Number(exhibitionId)
  const navigate = useNavigate()

  // 상품 선택 목록을 기획전 조회와 동시에 요청한다
  usePrefetchQuery(exhibitionQueries.productOptions())
  const { data: exhibition } = useSuspenseQuery(exhibitionQueries.detail(id))
  const { mutate, isPending } = useUpdateExhibition(id)

  const detailPath = `/exhibitions/${id}`

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      <PageHeader title="기획전 수정" description={exhibition.title} backTo={detailPath} backLabel="기획전 상세로" />
      {/* 조회가 끝난 뒤 렌더링되므로 첫 렌더부터 기획전 값으로 폼을 초기화한다 */}
      <ExhibitionForm
        defaultValues={toExhibitionFormValues(exhibition)}
        submitLabel="기획전 수정"
        pendingLabel="수정 중..."
        isSubmitting={isPending}
        onSubmit={(values) => mutate(values)}
        onCancel={() => navigate(detailPath)}
      />
    </div>
  )
}
