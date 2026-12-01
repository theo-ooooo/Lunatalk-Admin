import { Link } from 'react-router'
import { PackageOpen } from 'lucide-react'
import EmptyState from '@/components/shared/EmptyState'
import SectionCard from '@/components/shared/SectionCard'
import { toImageUrl } from '@/constants/image'
import type { ExhibitionProduct } from '../types'

export default function ExhibitionProductGrid({ products }: { products: ExhibitionProduct[] }) {
  // 쿼리 캐시의 배열을 그대로 정렬하면 캐시 원본이 바뀌므로 복사본을 정렬한다
  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder)

  return (
    <SectionCard title="전시 상품" description={`${products.length}개 상품 · 노출 순서대로`}>
      {sortedProducts.length === 0 ? (
        <EmptyState variant="plain" icon={PackageOpen} title="전시 상품이 없습니다." />
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {sortedProducts.map(({ product, sortOrder }) => (
            <li key={product.productId}>
              <Link
                to={`/products/${product.productId}`}
                aria-label={`${product.name} 상품 상세 보기`}
                className="group block overflow-hidden rounded-lg border bg-card transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-square bg-muted">
                  {product.images && product.images.length > 0 ? (
                    <img src={toImageUrl(product.images[0].imagePath)} alt="" loading="lazy" className="size-full object-cover" />
                  ) : (
                    <div className="flex size-full items-center justify-center text-xs text-muted-foreground">이미지 없음</div>
                  )}
                  <span className="absolute top-2 left-2 rounded-full bg-background/90 px-1.5 py-0.5 text-[11px] font-medium tabular-nums shadow-sm backdrop-blur">#{sortOrder}</span>
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-medium group-hover:underline group-hover:underline-offset-4">{product.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">{product.price.toLocaleString()}원</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  )
}
