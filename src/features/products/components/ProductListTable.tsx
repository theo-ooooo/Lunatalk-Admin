import { ImageOff, Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { toImageUrl } from '@/constants/image'
import type { Product } from '../types'

const columns: DataTableColumn<Product>[] = [
  {
    key: 'thumbnail',
    header: <span className="sr-only">썸네일</span>,
    headerClassName: 'w-[72px] min-w-[72px]',
    className: 'py-2 min-w-[72px]',
    cell: (product) => {
      const thumbnail = product.images.find((img) => img.imageType === 'PRODUCT_THUMBNAIL')?.imageUrl
      return thumbnail ? (
        <img src={toImageUrl(thumbnail)} alt="" loading="lazy" className="size-10 shrink-0 rounded-md border object-cover" />
      ) : (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground" aria-label="썸네일 없음">
          <ImageOff className="size-4" aria-hidden />
        </div>
      )
    },
  },
  {
    key: 'name',
    header: '상품명',
    headerClassName: 'min-w-[180px]',
    className: 'text-sm',
    cell: (product) => <div className="max-w-[26rem] truncate font-medium">{product.name}</div>,
  },
  {
    key: 'price',
    header: '가격',
    headerClassName: 'min-w-[100px] sm:w-[120px] text-right',
    className: 'text-right text-sm font-medium tabular-nums',
    cell: (product) => `${product.price.toLocaleString()}원`,
  },
  {
    key: 'quantity',
    header: '재고',
    headerClassName: 'min-w-[70px] sm:w-[90px] text-right',
    className: 'text-right text-sm tabular-nums text-muted-foreground',
    cell: (product) => product.quantity.toLocaleString(),
  },
  {
    key: 'visibility',
    header: '노출',
    headerClassName: 'min-w-[80px] sm:w-[100px]',
    cell: (product) => <StatusBadge value={product.visibility} map={VISIBILITY_BADGE} />,
  },
  {
    key: 'category',
    header: '카테고리',
    headerClassName: 'min-w-[100px] sm:w-[140px]',
    className: 'text-sm',
    cell: (product) => (product.category?.categoryName ? product.category.categoryName : <span className="text-muted-foreground">-</span>),
  },
  {
    key: 'colors',
    header: '색상',
    headerClassName: 'min-w-[100px]',
    className: 'text-xs sm:text-sm',
    cell: (product) => (
      <div className="flex flex-wrap gap-1">
        {product.colors.length > 0 ? (
          product.colors.map((color, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs font-normal">
              {color}
            </Badge>
          ))
        ) : (
          <span className="text-muted-foreground">-</span>
        )}
      </div>
    ),
  },
]

export default function ProductListTable({ products }: { products: Product[] }) {
  return (
    <DataTable
      columns={columns}
      rows={products}
      rowKey={(product) => product.productId}
      getRowHref={(product) => `/products/${product.productId}`}
      getRowLabel={(product) => `${product.name} 상세 보기`}
      empty={<EmptyState icon={Package} title="상품이 없습니다" description="새로운 상품을 등록해보세요." />}
    />
  )
}
