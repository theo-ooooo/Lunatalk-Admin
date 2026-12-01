import { useSuspenseQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import { exhibitionQueries } from '../queries'

interface Props {
  selected: number[]
  onSelect: (id: number) => void
  onRemove: (id: number) => void
  onClear: () => void
  error?: string
}

export default function ExhibitionProductSelector({ error, ...props }: Props) {
  return (
    <div className="space-y-3">
      <Label className="sr-only">상품 선택</Label>
      {/* 상품 목록을 불러오는 동안에도 폼의 나머지는 바로 보이도록 이 영역만 따로 기다린다 */}
      <AsyncBoundary loadingMessage="상품 목록을 불러오는 중입니다..." errorMessage="상품 목록을 불러오지 못했습니다." className="py-6">
        <ExhibitionProductOptions {...props} />
      </AsyncBoundary>
      {error && <p className="text-destructive text-sm">{error}</p>}
    </div>
  )
}

function ExhibitionProductOptions({ selected, onSelect, onRemove, onClear }: Omit<Props, 'error'>) {
  const {
    data: { content: products },
  } = useSuspenseQuery(exhibitionQueries.productOptions())

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Select onValueChange={(val) => onSelect(Number(val))}>
          <SelectTrigger aria-label="추가할 상품" className="w-full sm:w-72">
            <SelectValue placeholder="상품 선택" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.productId} value={String(product.productId)}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="button" variant="ghost" onClick={onClear} className="text-muted-foreground">
          전체 초기화
        </Button>
      </div>
      {selected.length > 0 ? (
        <ol className="divide-y rounded-lg border">
          {selected.map((id, index) => {
            const product = products.find((p) => p.productId === id)
            return (
              <li key={id} className="flex items-center gap-3 px-3 py-2 text-sm">
                <span className="w-5 shrink-0 text-xs text-muted-foreground tabular-nums">{index + 1}</span>
                <span className="min-w-0 flex-1 truncate">{product?.name ?? `상품 ID: ${id}`}</span>
                <Button variant="ghost" size="sm" type="button" onClick={() => onRemove(id)} className="text-muted-foreground hover:text-destructive">
                  삭제
                </Button>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="rounded-lg border border-dashed px-3 py-4 text-center text-sm text-muted-foreground">선택한 상품이 없습니다.</p>
      )}
    </>
  )
}
