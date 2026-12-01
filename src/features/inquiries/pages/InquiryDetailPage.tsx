import { useParams, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { useSuspenseQuery } from '@tanstack/react-query'
import { inquiryQueries } from '../queries'
import InquiryDetailSection from '../components/InquiryDetailSection'
import { ArrowLeft } from 'lucide-react'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function InquiryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const inquiryId = id ? parseInt(id, 10) : 0
  const { data: inquiry } = useSuspenseQuery(inquiryQueries.detail(inquiryId))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/inquiries')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">문의 상세</h2>
            <p className="text-sm text-muted-foreground mt-1">문의 #{inquiry.inquiryId}</p>
          </div>
        </div>
      </div>

      <InquiryDetailSection inquiry={inquiry} />
    </div>
  )
}
