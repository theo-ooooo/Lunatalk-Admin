import { Link } from 'react-router'
import { PackageOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import EmptyState from '@/components/shared/EmptyState'
import SectionCard from '@/components/shared/SectionCard'
import { toImageUrl } from '@/constants/image'
import type { ExhibitionProduct } from '../types'

export default function ExhibitionProductGrid({ products }: { products: ExhibitionProduct[] }) {
  // 쿼리 캐시의 배열을 그대로 정렬하면 캐시 원본이 바뀌므로 복사본을 정렬한다
  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder)

  return (
    <SectionCard title={`전시 상품 (${products.length}개)`}>
      {sortedProducts.length === 0 ? (
        <EmptyState variant="plain" icon={PackageOpen} title="전시 상품이 없습니다." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedProducts.map(({ product, sortOrder }) => (
            <Card key={product.productId} className="overflow-hidden">
              <div className="aspect-square bg-muted">
                {product.images && product.images.length > 0 ? (
                  <img src={toImageUrl(product.images[0].imagePath)} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">이미지 없음</div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{product.price.toLocaleString()}원</p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="outline">순서: {sortOrder}</Badge>
                  <Button asChild size="sm" variant="outline">
                    <Link to={`/products/${product.productId}`}>상세보기</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </SectionCard>
  )
}
