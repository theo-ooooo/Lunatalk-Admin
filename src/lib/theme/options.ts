import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import type { Theme } from './storage'

// 테마 선택지 (상단바 메뉴·명령 팔레트)
export const THEME_OPTIONS: { value: Theme; label: string; icon: LucideIcon }[] = [
  { value: 'light', label: '라이트', icon: Sun },
  { value: 'dark', label: '다크', icon: Moon },
  { value: 'system', label: '시스템 설정', icon: Monitor },
]
