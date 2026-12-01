import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowRight, LogOut, Plus, Receipt } from 'lucide-react'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/components/ui/command'
import { useTheme } from '@/lib/theme/context'
import { NAV_GROUPS } from './navigation'
import { THEME_OPTIONS } from '@/lib/theme/options'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// 주문번호처럼 보이는 입력 (영문 대문자·숫자 6자 이상)
const ORDER_NUMBER_PATTERN = /^[A-Za-z0-9-]{6,}$/

const CREATE_ACTIONS = [
  { label: '상품 등록', path: '/products/new' },
  { label: '기획전 등록', path: '/exhibitions/create' },
]

// ⌘K / Ctrl+K 로 여는 화면 이동·명령 팔레트
export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate()
  const { setTheme } = useTheme()
  const [search, setSearch] = useState('')

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  const run = (action: () => void) => {
    onOpenChange(false)
    setSearch('')
    action()
  }

  const orderNumber = search.trim()
  const looksLikeOrderNumber = ORDER_NUMBER_PATTERN.test(orderNumber) && /\d/.test(orderNumber)

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) setSearch('')
      }}
    >
      <CommandInput placeholder="화면 이름이나 주문번호를 입력하세요..." value={search} onValueChange={setSearch} />
      <CommandList>
        {/* 주문 바로가기가 보일 때는 '결과 없음' 을 띄우지 않는다 */}
        {!looksLikeOrderNumber && <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>}

        {looksLikeOrderNumber && (
          <CommandGroup heading="주문 바로가기" forceMount>
            <CommandItem value={`order-${orderNumber}`} forceMount onSelect={() => run(() => navigate(`/orders/${encodeURIComponent(orderNumber.toUpperCase())}`))}>
              <Receipt />
              <span>
                주문 <span className="font-mono">{orderNumber.toUpperCase()}</span> 열기
              </span>
              <ArrowRight className="ml-auto" />
            </CommandItem>
          </CommandGroup>
        )}

        {NAV_GROUPS.map((group) => (
          <CommandGroup key={group.label} heading={group.label}>
            {group.items.map(({ label, path, icon: Icon, keywords }) => (
              <CommandItem key={path} value={label} keywords={keywords} onSelect={() => run(() => navigate(path))}>
                <Icon />
                {label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}

        <CommandSeparator />
        <CommandGroup heading="빠른 작업">
          {CREATE_ACTIONS.map(({ label, path }) => (
            <CommandItem key={path} value={label} onSelect={() => run(() => navigate(path))}>
              <Plus />
              {label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="테마">
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <CommandItem key={value} value={`테마 ${label}`} keywords={['theme', value]} onSelect={() => run(() => setTheme(value))}>
              <Icon />
              {label} 테마
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="계정">
          <CommandItem value="로그아웃" keywords={['logout']} onSelect={() => run(() => navigate('/logout'))}>
            <LogOut />
            로그아웃
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
