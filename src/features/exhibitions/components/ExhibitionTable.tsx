import { Link } from 'react-router'
import dayjs from 'dayjs'
import { Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import type { Exhibition } from '../types'
import ExhibitionDeleteButton from './ExhibitionDeleteButton'

const formatDateTime = (date: Date) => dayjs(date).format('YYYY-MM-DD HH:mm')

const columns: DataTableColumn<Exhibition>[] = [
  {
    key: 'title',
    header: '제목',
    headerClassName: 'min-w-[160px]',
    className: 'text-sm',
    cell: (exhibition) => (
      <Link to={`/exhibitions/${exhibition.exhibitionId}`} className="font-medium hover:underline underline-offset-4">
        {exhibition.title}
      </Link>
    ),
  },
  {
    key: 'period',
    header: '기간',
    headerClassName: 'min-w-[200px] sm:w-[300px]',
    className: 'text-sm text-muted-foreground tabular-nums',
    cell: (exhibition) => `${formatDateTime(exhibition.startAt)} ~ ${exhibition.endAt ? formatDateTime(exhibition.endAt) : '무기한'}`,
  },
  {
    key: 'visibility',
    header: '노출 여부',
    headerClassName: 'min-w-[100px] sm:w-[120px]',
    cell: (exhibition) => <StatusBadge value={exhibition.visibility} map={VISIBILITY_BADGE} />,
  },
  {
    key: 'productCount',
    header: '상품 수',
    headerClassName: 'min-w-[80px] sm:w-[100px] text-right',
    className: 'text-right tabular-nums text-sm',
    cell: (exhibition) => `${exhibition.products.length}개`,
  },
  {
    key: 'actions',
    header: <span className="sr-only">관리</span>,
    headerClassName: 'min-w-[150px] sm:w-[170px]',
    cell: (exhibition) => (
      <div className="flex justify-end gap-1.5">
        <Button asChild variant="outline" size="sm">
          <Link to={`/exhibitions/${exhibition.exhibitionId}`}>상세보기</Link>
        </Button>
        <ExhibitionDeleteButton exhibitionId={exhibition.exhibitionId} exhibitionTitle={exhibition.title} />
      </div>
    ),
  },
]

export default function ExhibitionTable({ exhibitions }: { exhibitions: Exhibition[] }) {
  return (
    <DataTable
      columns={columns}
      rows={exhibitions}
      rowKey={(exhibition) => exhibition.exhibitionId}
      getRowHref={(exhibition) => `/exhibitions/${exhibition.exhibitionId}`}
      getRowLabel={(exhibition) => `${exhibition.title} 상세 보기`}
      empty={<EmptyState icon={Layers} title="등록된 기획전이 없습니다" description="새로운 기획전을 추가해보세요." />}
    />
  )
}
