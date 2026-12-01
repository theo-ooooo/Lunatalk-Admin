import { LayoutDashboard, ShoppingCart, MessageSquare, Users, Package, Tag, CalendarRange, type LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  // 명령 팔레트 검색용 추가 키워드
  keywords?: string[]
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

// 사이드바·명령 팔레트·브레드크럼이 함께 쓰는 메뉴 구성
export const NAV_GROUPS: NavGroup[] = [
  {
    label: '개요',
    items: [{ label: '대시보드', path: '/', icon: LayoutDashboard, keywords: ['dashboard', 'home', '홈'] }],
  },
  {
    label: '주문·고객',
    items: [
      { label: '주문 관리', path: '/orders', icon: ShoppingCart, keywords: ['order', '주문'] },
      { label: '문의 관리', path: '/inquiries', icon: MessageSquare, keywords: ['inquiry', '문의', '답변'] },
      { label: '회원 관리', path: '/members', icon: Users, keywords: ['member', '회원', '고객'] },
    ],
  },
  {
    label: '상품',
    items: [
      { label: '상품 관리', path: '/products', icon: Package, keywords: ['product', '상품'] },
      { label: '카테고리 관리', path: '/categories', icon: Tag, keywords: ['category', '카테고리'] },
      { label: '기획전 관리', path: '/exhibitions', icon: CalendarRange, keywords: ['exhibition', '기획전'] },
    ],
  },
]

export const NAV_ITEMS = NAV_GROUPS.flatMap((group) => group.items)

export function isNavItemActive(item: NavItem, pathname: string) {
  return item.path === '/' ? pathname === '/' : pathname === item.path || pathname.startsWith(`${item.path}/`)
}
