import { useState } from 'react'
import Sidebar from '@/components/shared/Sidebar'
import Header from '@/components/shared/Header'
import { Outlet, useLocation, useMatches } from 'react-router'
import AsyncBoundary from '@/components/feedback/AsyncBoundary'
import type { RouteHandle } from '@/router/handle'

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const matches = useMatches()
  const handle = matches[matches.length - 1]?.handle as RouteHandle | undefined

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* 모바일 사이드바 오버레이 */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* 사이드바 */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 transition-transform duration-300 ease-in-out
        `}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* 메인 컨텐츠 */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-4 sm:p-6 pt-[100px] sm:pt-[72px] lg:pt-6">
          <div className="max-w-7xl mx-auto w-full">
            {/* 라우트 단위 Suspense·ErrorBoundary. 경로가 바뀌면 새 경계로 마운트해 이동 즉시 로딩 표시를 보여주고 에러 상태도 초기화한다 */}
            <AsyncBoundary key={location.pathname} loadingMessage={handle?.loadingMessage} notFoundMessage={handle?.notFoundMessage}>
              <Outlet />
            </AsyncBoundary>
          </div>
        </main>
      </div>
    </div>
  )
}
