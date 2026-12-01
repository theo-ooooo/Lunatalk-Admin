import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  // card: 단독으로 놓이는 흰 카드, plain: 이미 카드 안에 있을 때 (테두리·배경 없음)
  variant?: 'card' | 'plain'
  className?: string
}

// 목록·섹션에 보여줄 데이터가 없을 때의 안내
export default function EmptyState({ icon: Icon, title, description, action, variant = 'card', className }: EmptyStateProps) {
  return (
    <div className={cn(variant === 'card' ? 'bg-white dark:bg-gray-900 rounded-lg border shadow-sm p-16' : 'py-8', className)}>
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <Icon className="w-8 h-8 text-gray-400" aria-hidden />
        </div>
        <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</p>
        {description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>}
        {action && <div className="mt-4 flex justify-center">{action}</div>}
      </div>
    </div>
  )
}
