import { Fragment } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { NAV_ITEMS } from './navigation'

interface Crumb {
  label: string
  to?: string
  mono?: boolean
}

const SUB_PAGE_LABELS: Record<string, string> = {
  new: '등록',
  create: '등록',
  edit: '수정',
}

// 경로에서 브레드크럼을 만든다 (예: /orders/L3BHXETYVGH → 주문 관리 / L3BHXETYVGH)
function toCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return [{ label: '대시보드' }]

  const root = NAV_ITEMS.find((item) => item.path === `/${segments[0]}`)
  const crumbs: Crumb[] = [{ label: root?.label ?? segments[0], to: `/${segments[0]}` }]

  segments.slice(1).forEach((segment, index) => {
    const to = `/${segments.slice(0, index + 2).join('/')}`
    const decoded = decodeURIComponent(segment)
    crumbs.push(SUB_PAGE_LABELS[segment] ? { label: SUB_PAGE_LABELS[segment], to } : { label: /^\d+$/.test(decoded) ? `#${decoded}` : decoded, to, mono: true })
  })

  // 마지막 항목은 현재 위치라 링크로 만들지 않는다
  delete crumbs[crumbs.length - 1].to
  return crumbs
}

export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const crumbs = toCrumbs(pathname)

  return (
    <nav aria-label="현재 위치" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1 text-sm">
        {crumbs.map((crumb, index) => (
          <Fragment key={`${crumb.label}-${index}`}>
            {index > 0 && (
              <li aria-hidden className="hidden shrink-0 text-muted-foreground/60 sm:block">
                <ChevronRight className="size-3.5" />
              </li>
            )}
            <li className={index === crumbs.length - 1 ? 'min-w-0 truncate font-medium text-foreground' : 'hidden shrink-0 sm:block'}>
              {crumb.to ? (
                <Link to={crumb.to} className="rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className={crumb.mono ? 'font-mono text-[13px]' : undefined}>
                  {crumb.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}
