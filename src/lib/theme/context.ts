import { createContext, useContext } from 'react'
import type { ResolvedTheme, Theme } from './storage'

interface ThemeContextValue {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme 은 ThemeProvider 안에서 사용해야 합니다.')
  return value
}
