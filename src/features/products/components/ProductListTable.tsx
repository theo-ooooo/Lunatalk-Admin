import { Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import { toImageUrl } from '@/constants/image'
import type { Product } from '../types'

const columns: DataTableColumn<Product>[] = [
  {
    key: 'thumbnail',
    header: '썸네일',
    headerClassName: 'min-w-[80px] sm:w-[100px]',
    className: 'text-xs sm:text-sm',
    cell: (product) => {
      const thumbnail = product.images.find((img) => img.imageType === 'PRODUCT_THUMBNAIL')?.imageUrl
      return thumbnail ? (
        <img src={toImageUrl(thumbnail)} alt="썸네일" className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg border border-gray-200 dark:border-gray-700" />
      ) : (
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-400 rounded-lg border border-gray-200 dark:border-gray-700">없음</div>
      )
    },
  },
  {
    key: 'name',
    header: '상품명',
    headerClassName: 'min-w-[150px]',
    className: 'text-xs sm:text-sm',
    cell: (product) => <div className="font-medium text-gray-900 dark:text-gray-100">{product.name}</div>,
  },
  {
    key: 'price',
    header: '가격',
    headerClassName: 'min-w-[100px] sm:w-[120px]',
    className: 'text-xs sm:text-sm',
    cell: (product) => <span className="font-semibold text-gray-900 dark:text-gray-100">{product.price.toLocaleString()}원</span>,
  },
  {
    key: 'category',
    header: '카테고리',
    headerClassName: 'min-w-[100px] sm:w-[140px]',
    className: 'text-xs sm:text-sm',
    cell: (product) =>
      product.category?.categoryName ? (
        <Badge variant="outline" className="text-xs font-normal">
          {product.category.categoryName}
        </Badge>
      ) : (
        <span className="text-xs text-gray-400">없음</span>
      ),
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
          <span className="text-xs text-gray-400">-</span>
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
