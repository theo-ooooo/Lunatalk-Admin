import { Link } from 'react-router'
import dayjs from 'dayjs'
import { ArrowUpRight } from 'lucide-react'
import SectionCard from '@/components/shared/SectionCard'
import DescriptionList from '@/components/shared/DescriptionList'
import StatusBadge from '@/components/shared/StatusBadge'
import { INQUIRY_STATUS_BADGE, INQUIRY_TYPE_BADGE } from '../constants'
import type { Inquiry } from '../types'
import InquiryReplyForm from './InquiryReplyForm'
import InquiryReplyDeleteButton from './InquiryReplyDeleteButton'

interface Props {
  inquiry: Inquiry
}

const formatDateTime = (value: string) => dayjs(value).format('YYYY-MM-DD HH:mm')

export default function InquiryDetailSection({ inquiry }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
      {/* 오른쪽: 문의 정보 (모바일에서는 위) */}
      <aside className="lg:sticky lg:top-20 lg:col-start-3 lg:row-start-1">
        <SectionCard title="문의 정보">
          <DescriptionList
            items={[
              { label: '타입', value: <StatusBadge value={inquiry.type} map={INQUIRY_TYPE_BADGE} /> },
              { label: '상태', value: <StatusBadge value={inquiry.status} map={INQUIRY_STATUS_BADGE} /> },
              {
                label: '작성자',
                value: (
                  <Link to={`/members/${inquiry.member.memberId}`} className="text-brand underline-offset-4 hover:underline">
                    {inquiry.member.nickname || inquiry.member.username}
                  </Link>
                ),
              },
              { label: '작성일시', value: formatDateTime(inquiry.createdAt), className: 'tabular-nums font-normal' },
              ...(inquiry.referenceName
                ? [
                    {
                      label: '참조 상품',
                      value: inquiry.referenceId ? (
                        <Link to={`/products/${inquiry.referenceId}`} className="inline-flex items-center gap-0.5 text-brand underline-offset-4 hover:underline">
                          {inquiry.referenceName}
                          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                        </Link>
                      ) : (
                        inquiry.referenceName
                      ),
                    },
                  ]
                : []),
            ]}
          />
        </SectionCard>
      </aside>

      {/* 왼쪽: 문의 내용 · 답변 */}
      <div className="min-w-0 space-y-5 lg:col-span-2 lg:row-start-1">
        <SectionCard title={inquiry.title}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{inquiry.content}</p>
        </SectionCard>

        {inquiry.reply && (
          <SectionCard
            title={
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
                관리자 답변
              </span>
            }
            description={`${inquiry.reply.admin.nickname || inquiry.reply.admin.username} · ${formatDateTime(inquiry.reply.createdAt)}${
              inquiry.reply.updatedAt !== inquiry.reply.createdAt ? ` (수정 ${formatDateTime(inquiry.reply.updatedAt)})` : ''
            }`}
            actions={<InquiryReplyDeleteButton inquiryId={inquiry.inquiryId} />}
            className="border-emerald-500/30"
          >
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{inquiry.reply.content}</p>
          </SectionCard>
        )}

        {/* 답변 작성/수정 폼. 답변 등록·수정·삭제 후 갱신된 답변으로 폼을 다시 초기화한다 */}
        <InquiryReplyForm key={inquiry.reply?.updatedAt ?? 'new'} inquiryId={inquiry.inquiryId} existingReply={inquiry.reply} />
      </div>
    </div>
  )
}
