import { Fragment, type Key, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'

export interface DataTableColumn<T> {
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  // 너비·정렬 등 (예: 'min-w-[120px] sm:w-[160px] text-right')
  headerClassName?: string
  className?: string
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => Key
  // 지정하면 행 전체가 해당 경로로 가는 링크처럼 동작한다 (클릭·Enter)
  getRowHref?: (row: T) => string
  getRowLabel?: (row: T) => string
  // 행 아래에 덧붙일 보조 행 (예: 주문 상품 목록)
  renderSubRows?: (row: T) => ReactNode
  // rows 가 비었을 때 표 대신 보여줄 내용
  empty?: ReactNode
  // card: 테두리 카드로 감싼다, plain: 이미 카드 안에 있을 때
  variant?: 'card' | 'plain'
  className?: string
}

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, [role="button"], [role="dialog"], [role="alertdialog"]'

// 행 안의 버튼·링크나 행에서 연 다이얼로그(포털)에서 올라온 이벤트는 행 이동으로 처리하지 않는다
function isFromNestedControl(e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) {
  const target = e.target as HTMLElement
  if (!e.currentTarget.contains(target)) return true
  const control = target.closest(INTERACTIVE_SELECTOR)
  return !!control && e.currentTarget.contains(control)
}

// 관리 화면 목록 표의 공통 틀 (카드 컨테이너·가로 스크롤·헤더 스타일·행 링크). 열 정의는 각 기능 컴포넌트가 가진다
export default function DataTable<T>({ columns, rows, rowKey, getRowHref, getRowLabel, renderSubRows, empty, variant = 'card', className }: DataTableProps<T>) {
  const navigate = useNavigate()

  if (rows.length === 0 && empty) return <>{empty}</>

  const table = (
    <Table containerClassName={variant === 'card' ? 'xl:overflow-x-visible' : undefined}>
      <TableHeader>
        <TableRow className="border-b hover:bg-transparent">
          {columns.map((column) => (
            <TableHead
              key={column.key}
              className={cn(
                'h-10 bg-muted/60 px-4 text-xs font-medium text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-muted/70',
                // 페이지를 스크롤해도 머리글이 상단 바 아래에 붙어 있도록 한다 (가로 스크롤이 없는 넓은 화면)
                variant === 'card' && 'xl:sticky xl:top-14 xl:z-10',
                column.headerClassName,
              )}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const href = getRowHref?.(row)
          const linkProps = href
            ? {
                role: 'link',
                tabIndex: 0,
                'aria-label': getRowLabel?.(row),
                onClick: (e: MouseEvent<HTMLTableRowElement>) => {
                  if (isFromNestedControl(e)) return
                  navigate(href)
                },
                onKeyDown: (e: KeyboardEvent<HTMLTableRowElement>) => {
                  if (e.key !== 'Enter' || isFromNestedControl(e)) return
                  e.preventDefault()
                  navigate(href)
                },
              }
            : {}

          return (
            <Fragment key={rowKey(row)}>
              <TableRow
                className={cn(
                  'transition-colors hover:bg-muted/40',
                  href && 'cursor-pointer focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                )}
                {...linkProps}
              >
                {columns.map((column) => (
                  <TableCell key={column.key} className={cn('h-12 px-4 py-2', column.className)}>
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
              {renderSubRows?.(row)}
            </Fragment>
          )
        })}
      </TableBody>
    </Table>
  )

  if (variant === 'plain') return <div className={className}>{table}</div>

  // overflow-clip 은 스크롤 영역을 만들지 않아 머리글 sticky 가 페이지 기준으로 동작한다
  return <div className={cn('overflow-clip rounded-xl border bg-card shadow-xs', className)}>{table}</div>
}
