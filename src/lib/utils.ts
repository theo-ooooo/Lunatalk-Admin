import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// undefined·null·빈 문자열 값을 뺀 쿼리 파라미터 객체를 만든다 (axios params 로 넘길 때 사용)
export function omitEmptyParams<T extends object>(params: T): Partial<T> {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')) as Partial<T>
}
