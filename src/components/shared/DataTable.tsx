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
  // card: 흰 카드로 감싼다, plain: 이미 카드 안에 있을 때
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
    <Table>
      <TableHeader>
        <TableRow className="bg-gray-50 dark:bg-gray-800/50">
          {columns.map((column) => (
            <TableHead key={column.key} className={cn('font-semibold text-gray-700 dark:text-gray-300 text-xs sm:text-sm', column.headerClassName)}>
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
                  'border-b hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
                  href && 'cursor-pointer focus-visible:outline-none focus-visible:bg-gray-50 dark:focus-visible:bg-gray-800/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                )}
                {...linkProps}
              >
                {columns.map((column) => (
                  <TableCell key={column.key} className={column.className}>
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

  return <div className={cn('bg-white dark:bg-gray-900 rounded-lg border shadow-sm overflow-hidden', className)}>{table}</div>
}
