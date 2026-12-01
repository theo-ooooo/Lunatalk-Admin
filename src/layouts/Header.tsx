import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import Breadcrumbs from './Breadcrumbs'
import ThemeToggle from './ThemeToggle'

interface HeaderProps {
  onMenuClick: () => void
  onOpenCommand: () => void
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

// 상단 바: 모바일 메뉴 버튼 · 브레드크럼 · 명령 팔레트 · 테마
export default function Header({ onMenuClick, onOpenCommand }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-6 lg:px-8">
      <Button variant="ghost" size="icon" className="-ml-2 size-8 lg:hidden" onClick={onMenuClick} aria-label="메뉴 열기">
        <Menu />
      </Button>

      <div className="min-w-0 flex-1">
        <Breadcrumbs />
      </div>

      <Button
        variant="outline"
        onClick={onOpenCommand}
        aria-label="검색 및 명령 팔레트 열기"
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
        className="h-8 gap-2 px-2.5 text-muted-foreground shadow-none sm:w-56 sm:justify-start lg:w-64"
      >
        <Search className="size-4" />
        <span className="hidden text-sm font-normal sm:inline">검색 · 이동</span>
        <span className="ml-auto hidden items-center gap-0.5 sm:flex">
          <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>
      <ThemeToggle />
    </header>
  )
}
