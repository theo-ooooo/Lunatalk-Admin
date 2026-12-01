import { Link, useNavigate, useParams } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Pencil } from 'lucide-react'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { Button } from '@/components/ui/button'
import PageHeader from '@/components/shared/PageHeader'
import { exhibitionQueries } from '../queries'
import ExhibitionDeleteButton from '../components/ExhibitionDeleteButton'
import ExhibitionInfoCard from '../components/ExhibitionInfoCard'
import ExhibitionProductGrid from '../components/ExhibitionProductGrid'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function ExhibitionDetailPage() {
  const { exhibitionId } = useParams<{ exhibitionId: string }>()
  const navigate = useNavigate()

  const { data: exhibition } = useSuspenseQuery(exhibitionQueries.detail(Number(exhibitionId)))

  return (
    <div className="space-y-5">
      <PageHeader
        title={exhibition.title}
        description={exhibition.description}
        backTo="/exhibitions"
        backLabel="기획전 목록"
        meta={<StatusBadge value={exhibition.visibility} map={VISIBILITY_BADGE} />}
        actions={
          <>
            <Button asChild>
              <Link to={`/exhibitions/${exhibition.exhibitionId}/edit`}>
                <Pencil />
                수정
              </Link>
            </Button>
            <ExhibitionDeleteButton exhibitionId={exhibition.exhibitionId} exhibitionTitle={exhibition.title} onDeleted={() => navigate('/exhibitions')} />
          </>
        }
      />
      <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
        <aside className="lg:sticky lg:top-20 lg:col-start-3 lg:row-start-1">
          <ExhibitionInfoCard exhibition={exhibition} />
        </aside>
        <div className="min-w-0 lg:col-span-2 lg:row-start-1">
          <ExhibitionProductGrid products={exhibition.products} />
        </div>
      </div>
    </div>
  )
}
