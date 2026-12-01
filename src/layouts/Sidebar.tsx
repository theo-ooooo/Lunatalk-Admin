import { Link, useLocation } from 'react-router'
import { LogOut, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { NAV_GROUPS, isNavItemActive, type NavItem } from './navigation'

interface SidebarProps {
  // 데스크톱에서 아이콘만 보이도록 접힌 상태 (모바일 시트에서는 항상 펼친다)
  collapsed: boolean
  onToggleCollapsed: () => void
  // 모바일 시트 닫기
  onClose: () => void
  mobile?: boolean
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-sm', className)} aria-hidden>
      <span className="text-sm font-bold">L</span>
    </div>
  )
}

export default function Sidebar({ collapsed, onToggleCollapsed, onClose, mobile = false }: SidebarProps) {
  const location = useLocation()
  const iconOnly = collapsed && !mobile

  return (
    <aside
      aria-label="주 메뉴"
      className={cn('flex h-svh flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out', iconOnly ? 'w-[60px]' : 'w-64 lg:w-60')}
    >
      {/* 브랜드 */}
      <div className={cn('flex h-14 shrink-0 items-center gap-2.5 px-3.5', iconOnly && 'justify-center px-0')}>
        <Link
          to="/"
          onClick={onClose}
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          aria-label="Lunatalk 관리자 홈"
        >
          <BrandMark />
          {!iconOnly && (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-semibold text-foreground">Lunatalk</p>
              <p className="truncate text-[11px] text-muted-foreground">Admin</p>
            </div>
          )}
        </Link>
        {mobile && (
          <Button variant="ghost" size="icon" className="ml-auto size-8" onClick={onClose} aria-label="메뉴 닫기">
            <X />
          </Button>
        )}
      </div>

      {/* 메뉴 */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2.5 py-2">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            {iconOnly ? (
              <div className="mx-auto mb-2 h-px w-6 bg-sidebar-border first:hidden" aria-hidden />
            ) : (
              <p className="mb-1 px-2.5 text-[11px] font-medium tracking-wide text-muted-foreground">{group.label}</p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.path}>
                  <SidebarLink item={item} active={isNavItemActive(item, location.pathname)} iconOnly={iconOnly} onNavigate={onClose} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* 계정 영역 */}
      <div className="shrink-0 border-t border-sidebar-border p-2.5">
        <div className={cn('flex items-center gap-2', iconOnly && 'flex-col')}>
          {!iconOnly && (
            <div className="flex min-w-0 flex-1 items-center gap-2.5 px-1">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand-soft-foreground" aria-hidden>
                관
              </div>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-medium text-foreground">관리자</p>
                <p className="truncate text-[11px] text-muted-foreground">Lunatalk</p>
              </div>
            </div>
          )}
          <IconAction label="로그아웃" iconOnly={iconOnly}>
            <Button asChild variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground">
              <Link to="/logout" aria-label="로그아웃">
                <LogOut />
              </Link>
            </Button>
          </IconAction>
          {!mobile && (
            <IconAction label={collapsed ? '메뉴 펼치기' : '메뉴 접기'} iconOnly>
              <Button
                variant="ghost"
                size="icon"
                className="hidden size-8 text-muted-foreground hover:text-foreground lg:inline-flex"
                onClick={onToggleCollapsed}
                aria-label={collapsed ? '메뉴 펼치기' : '메뉴 접기'}
                aria-expanded={!collapsed}
              >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>
            </IconAction>
          )}
        </div>
      </div>
    </aside>
  )
}

function IconAction({ label, iconOnly, children }: { label: string; iconOnly: boolean; children: React.ReactNode }) {
  if (!iconOnly) return <>{children}</>
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function SidebarLink({ item, active, iconOnly, onNavigate }: { item: NavItem; active: boolean; iconOnly: boolean; onNavigate: () => void }) {
  const Icon = item.icon
  const link = (
    <Link
      to={item.path}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      aria-label={iconOnly ? item.label : undefined}
      className={cn(
        'group relative flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
        iconOnly && 'justify-center px-0',
        active ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground',
      )}
    >
      {active && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-brand" aria-hidden />}
      <Icon className={cn('size-4 shrink-0', active ? 'text-brand' : 'text-muted-foreground group-hover:text-foreground')} aria-hidden />
      {!iconOnly && <span className="truncate">{item.label}</span>}
    </Link>
  )

  if (!iconOnly) return link
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{item.label}</TooltipContent>
    </Tooltip>
  )
}
