import { Tag } from 'lucide-react'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { CATEGORY_STATUS_BADGE } from '../constants'
import type { Category } from '../types'
import CategoryDeleteButton from './CategoryDeleteButton'
import CategoryEditButton from './CategoryEditButton'

const columns: DataTableColumn<Category>[] = [
  { key: 'categoryId', header: 'ID', headerClassName: 'min-w-[60px] sm:w-[80px]', className: 'font-mono text-xs text-muted-foreground tabular-nums', cell: (cat) => `#${cat.categoryId}` },
  { key: 'categoryName', header: '카테고리명', headerClassName: 'min-w-[120px]', className: 'font-medium text-sm', cell: (cat) => cat.categoryName },
  { key: 'status', header: '상태', headerClassName: 'min-w-[80px] sm:w-[100px]', cell: (cat) => <StatusBadge value={cat.status} map={CATEGORY_STATUS_BADGE} /> },
  { key: 'visibility', header: '노출', headerClassName: 'min-w-[80px] sm:w-[100px]', cell: (cat) => <StatusBadge value={cat.visibility} map={VISIBILITY_BADGE} /> },
  {
    key: 'productCount',
    header: '상품 수',
    headerClassName: 'min-w-[90px] sm:w-[110px] text-right',
    className: 'text-right tabular-nums text-sm',
    cell: (cat) => `${(cat.productCount || 0).toLocaleString()}개`,
  },
  {
    key: 'actions',
    header: <span className="sr-only">관리</span>,
    headerClassName: 'min-w-[170px] sm:w-[180px]',
    cell: (cat) => (
      <div className="flex justify-end gap-1.5">
        <CategoryEditButton categoryId={cat.categoryId} />
        <CategoryDeleteButton categoryId={cat.categoryId} categoryName={cat.categoryName} />
      </div>
    ),
  },
]

export default function CategoryTable({ categories }: { categories: Category[] }) {
  return (
    <DataTable
      columns={columns}
      rows={categories}
      rowKey={(cat) => cat.categoryId}
      empty={<EmptyState icon={Tag} title="등록된 카테고리가 없습니다" description="새로운 카테고리를 추가해보세요." />}
    />
  )
}
