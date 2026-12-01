import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation, useMatches } from 'react-router'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import type { RouteHandle } from '@/router/handle'
import { cn } from '@/lib/utils'
import Sidebar from './Sidebar'
import Header from './Header'
import CommandPalette from './CommandPalette'

const SIDEBAR_COLLAPSED_KEY = 'lunatalk-admin-sidebar-collapsed'

function readCollapsed() {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const [commandOpen, setCommandOpen] = useState(false)
  const location = useLocation()
  const matches = useMatches()
  const handle = matches[matches.length - 1]?.handle as RouteHandle | undefined

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      try {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, prev ? '0' : '1')
      } catch {
        // 저장하지 못해도 이번 화면에서는 접힌 상태를 유지한다
      }
      return !prev
    })
  }, [])

  // 모바일 메뉴가 열려 있으면 Esc 로 닫는다
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <div className="flex min-h-svh bg-background">
      {/* 데스크톱 사이드바 */}
      <div className="sticky top-0 hidden h-svh shrink-0 lg:block">
        <Sidebar collapsed={collapsed} onToggleCollapsed={toggleCollapsed} onClose={() => {}} />
      </div>

      {/* 모바일 사이드바 시트 */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', !mobileOpen && 'pointer-events-none')} aria-hidden={!mobileOpen}>
        <div className={cn('absolute inset-0 bg-black/50 transition-opacity duration-200', mobileOpen ? 'opacity-100' : 'opacity-0')} onClick={() => setMobileOpen(false)} />
        <div className={cn('absolute inset-y-0 left-0 shadow-xl transition-transform duration-200 ease-out', mobileOpen ? 'translate-x-0' : '-translate-x-full')} inert={!mobileOpen}>
          <Sidebar mobile collapsed={false} onToggleCollapsed={toggleCollapsed} onClose={() => setMobileOpen(false)} />
        </div>
      </div>

      {/* 메인 */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setMobileOpen(true)} onOpenCommand={() => setCommandOpen(true)} />
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="mx-auto w-full max-w-screen-2xl">
            {/* 라우트 단위 Suspense·ErrorBoundary. 경로가 바뀌면 새 경계로 마운트해 이동 즉시 로딩 표시를 보여주고 에러 상태도 초기화한다 */}
            <AsyncBoundary key={location.pathname} loadingMessage={handle?.loadingMessage} notFoundMessage={handle?.notFoundMessage}>
              <Outlet />
            </AsyncBoundary>
          </div>
        </main>
      </div>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  )
}
