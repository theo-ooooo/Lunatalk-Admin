import type { FormEvent, ReactNode } from 'react'
import { RotateCcw, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface ListToolbarProps {
  onSubmit: () => void
  onReset: () => void
  children: ReactNode
  className?: string
}

// 목록 위의 검색·필터 줄. 입력은 그대로 두고 [검색] 이나 Enter 로 조회한다
export default function ListToolbar({ onSubmit, onReset, children, className }: ListToolbarProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('flex flex-wrap items-center gap-2', className)}>
      {children}
      <div className="flex items-center gap-2 max-sm:w-full">
        <Button type="button" variant="ghost" onClick={onReset} className="text-muted-foreground max-sm:flex-1">
          <RotateCcw />
          초기화
        </Button>
        <Button type="submit" className="max-sm:flex-1">
          <Search />
          검색
        </Button>
      </div>
    </form>
  )
}

interface ToolbarSearchInputProps extends React.ComponentProps<typeof Input> {
  // 화면에 보이지 않는 라벨 (placeholder 만으로는 접근성 라벨이 되지 않는다)
  label: string
}

// 돋보기 아이콘이 붙은 툴바용 검색 입력
export function ToolbarSearchInput({ label, className, ...props }: ToolbarSearchInputProps) {
  return (
    <div className={cn('relative w-full sm:w-48', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input aria-label={label} className="pl-8" {...props} />
    </div>
  )
}
