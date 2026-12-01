import { Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { CATEGORY_STATUS_BADGE } from '../constants'
import type { Category } from '../types'
import CategoryDeleteButton from './CategoryDeleteButton'
import CategoryEditButton from './CategoryEditButton'

const columns: DataTableColumn<Category>[] = [
  { key: 'categoryId', header: 'ID', headerClassName: 'min-w-[60px] sm:w-[80px]', className: 'font-mono text-xs text-gray-500 dark:text-gray-400', cell: (cat) => `#${cat.categoryId}` },
  { key: 'categoryName', header: '카테고리명', headerClassName: 'min-w-[120px]', className: 'font-medium text-gray-900 dark:text-gray-100 text-xs sm:text-sm', cell: (cat) => cat.categoryName },
  { key: 'status', header: '상태', headerClassName: 'min-w-[80px] sm:w-[100px]', cell: (cat) => <StatusBadge value={cat.status} map={CATEGORY_STATUS_BADGE} /> },
  { key: 'visibility', header: '노출', headerClassName: 'min-w-[80px] sm:w-[100px]', cell: (cat) => <StatusBadge value={cat.visibility} map={VISIBILITY_BADGE} /> },
  {
    key: 'productCount',
    header: '상품 갯수',
    headerClassName: 'min-w-[100px] sm:w-[120px]',
    cell: (cat) => (
      <Badge variant="outline" className="text-xs font-normal">
        {cat.productCount || 0}개
      </Badge>
    ),
  },
  {
    key: 'actions',
    header: '액션',
    headerClassName: 'min-w-[150px] sm:w-[180px] text-center',
    cell: (cat) => (
      <div className="flex flex-col sm:flex-row gap-2 justify-center">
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
