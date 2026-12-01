import { useParams } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import PageHeader from '@/components/shared/PageHeader'
import { inquiryQueries } from '../queries'
import InquiryDetailSection from '../components/InquiryDetailSection'

// 로딩·404·오류 표시는 라우트 단위 경계(AdminLayout)가 담당한다
export default function InquiryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const inquiryId = id ? parseInt(id, 10) : 0
  const { data: inquiry } = useSuspenseQuery(inquiryQueries.detail(inquiryId))

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="문의 상세" description={`문의 #${inquiry.inquiryId}`} backTo="/inquiries" />
      <InquiryDetailSection inquiry={inquiry} />
    </div>
  )
}
