import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ResultCount from './ResultCount'

interface Props {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  // 지정하면 왼쪽에 "총 N건" 을 보여준다
  totalElements?: number
}

export default function Pagination({ currentPage, totalPages, onPageChange, totalElements }: Props) {
  const generatePageNumbers = () => {
    const pages = []

    const start = Math.max(0, currentPage - 2)
    const end = Math.min(totalPages - 1, currentPage + 2)

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    return pages
  }

  // 결과가 없으면 (빈 목록 안내만 보이도록) 페이지 이동을 숨긴다
  if (totalPages <= 0) return null

  return (
    <nav aria-label="페이지 이동" className="mt-3 flex flex-wrap items-center justify-between gap-3">
      {totalElements !== undefined ? <ResultCount count={totalElements} /> : <span />}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="size-8" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 0} aria-label="이전 페이지">
          <ChevronLeft />
        </Button>

        {generatePageNumbers().map((pageNum) => {
          const active = pageNum === currentPage
          return (
            <Button
              key={pageNum}
              variant={active ? 'outline' : 'ghost'}
              size="sm"
              onClick={() => onPageChange(pageNum)}
              aria-current={active ? 'page' : undefined}
              aria-label={`${pageNum + 1} 페이지`}
              className={active ? 'min-w-8 px-2 font-semibold tabular-nums' : 'min-w-8 px-2 text-muted-foreground tabular-nums'}
            >
              {pageNum + 1}
            </Button>
          )
        })}

        <Button variant="ghost" size="icon" className="size-8" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage >= totalPages - 1} aria-label="다음 페이지">
          <ChevronRight />
        </Button>
      </div>
    </nav>
  )
}
