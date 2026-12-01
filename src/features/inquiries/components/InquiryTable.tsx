import dayjs from 'dayjs'
import { MessageSquare } from 'lucide-react'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { INQUIRY_REPLY_BADGE, INQUIRY_STATUS_BADGE, INQUIRY_TYPE_BADGE } from '../constants'
import type { Inquiry } from '../types'

const columns: DataTableColumn<Inquiry>[] = [
  { key: 'inquiryId', header: 'ID', headerClassName: 'min-w-[60px] sm:w-[70px]', className: 'font-mono text-xs text-gray-500 dark:text-gray-400', cell: (inquiry) => `#${inquiry.inquiryId}` },
  {
    key: 'title',
    header: '제목',
    headerClassName: 'min-w-[150px]',
    className: 'text-xs sm:text-sm',
    cell: (inquiry) => <div className="font-medium text-gray-900 dark:text-gray-100">{inquiry.title}</div>,
  },
  { key: 'type', header: '타입', headerClassName: 'min-w-[90px] sm:w-[110px]', className: 'text-xs sm:text-sm', cell: (inquiry) => <StatusBadge value={inquiry.type} map={INQUIRY_TYPE_BADGE} /> },
  {
    key: 'status',
    header: '상태',
    headerClassName: 'min-w-[80px] sm:w-[100px]',
    className: 'text-xs sm:text-sm',
    cell: (inquiry) => <StatusBadge value={inquiry.status} map={INQUIRY_STATUS_BADGE} />,
  },
  {
    key: 'member',
    header: '작성자',
    headerClassName: 'min-w-[100px] sm:w-[120px]',
    className: 'text-xs sm:text-sm text-gray-700 dark:text-gray-300',
    cell: (inquiry) => inquiry.member.nickname || inquiry.member.username,
  },
  {
    key: 'createdAt',
    header: '작성일시',
    headerClassName: 'min-w-[140px] sm:w-[160px]',
    className: 'text-xs sm:text-sm text-gray-500 dark:text-gray-400',
    cell: (inquiry) => dayjs(inquiry.createdAt).format('YYYY-MM-DD HH:mm'),
  },
  {
    key: 'reply',
    header: '답변',
    headerClassName: 'min-w-[70px] sm:w-[90px] text-center',
    className: 'text-center',
    cell: (inquiry) => <StatusBadge value={inquiry.reply ? 'REPLIED' : 'WAITING'} map={INQUIRY_REPLY_BADGE} />,
  },
]

export default function InquiryTable({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <DataTable
      columns={columns}
      rows={inquiries}
      rowKey={(inquiry) => inquiry.inquiryId}
      getRowHref={(inquiry) => `/inquiries/${inquiry.inquiryId}`}
      getRowLabel={(inquiry) => `문의 ${inquiry.title} 상세 보기`}
      empty={<EmptyState icon={MessageSquare} title="문의가 없습니다" description="검색 조건을 변경해보세요." />}
    />
  )
}
