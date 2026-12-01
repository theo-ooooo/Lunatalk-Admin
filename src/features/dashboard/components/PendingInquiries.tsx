import { Link } from 'react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { MessageSquareText } from 'lucide-react'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { inquiryQueries } from '@/features/inquiries/queries'
import { INQUIRY_TYPE_BADGE } from '@/features/inquiries/constants'

// 문의 목록 API 의 상태 필터로 답변 대기(PENDING) 문의만 가져온다
const PENDING_PARAMS = { page: 0, size: 5, status: 'PENDING' } as const

export default function PendingInquiries() {
  const { data } = useSuspenseQuery(inquiryQueries.list(PENDING_PARAMS))

  if (data.content.length === 0) return <EmptyState variant="plain" icon={MessageSquareText} title="답변 대기 중인 문의가 없습니다" description="새 문의가 들어오면 여기에 표시됩니다." />

  return (
    <ul className="-mx-2 divide-y">
      {data.content.map((inquiry) => (
        <li key={inquiry.inquiryId}>
          <Link
            to={`/inquiries/${inquiry.inquiryId}`}
            aria-label={`문의 ${inquiry.title} 상세 보기`}
            className="flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{inquiry.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {inquiry.member.nickname || inquiry.member.username} · <span className="tabular-nums">{dayjs(inquiry.createdAt).format('MM.DD HH:mm')}</span>
              </p>
            </div>
            <StatusBadge value={inquiry.type} map={INQUIRY_TYPE_BADGE} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

// 카드 제목 옆 대기 건수 (같은 쿼리를 쓰므로 추가 요청 없음)
export function PendingInquiryCount() {
  const { data } = useSuspenseQuery(inquiryQueries.list(PENDING_PARAMS))
  if (data.totalElements === 0) return null
  return <span className="ml-1.5 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700 tabular-nums dark:text-amber-300">{data.totalElements}</span>
}
