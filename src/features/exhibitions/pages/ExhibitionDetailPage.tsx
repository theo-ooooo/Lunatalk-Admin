import { Link, useNavigate, useParams } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Edit } from 'lucide-react'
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
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={exhibition.title}
        description={exhibition.description}
        backTo="/exhibitions"
        actions={
          <>
            <Button asChild>
              <Link to={`/exhibitions/${exhibition.exhibitionId}/edit`}>
                <Edit className="w-4 h-4 mr-2" />
                수정
              </Link>
            </Button>
            <ExhibitionDeleteButton exhibitionId={exhibition.exhibitionId} exhibitionTitle={exhibition.title} onDeleted={() => navigate('/exhibitions')} />
          </>
        }
      />
      <ExhibitionInfoCard exhibition={exhibition} />
      <ExhibitionProductGrid products={exhibition.products} />
    </div>
  )
}
