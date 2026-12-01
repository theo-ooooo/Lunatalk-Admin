import type { ReactNode } from 'react'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface SectionCardProps {
  title: ReactNode
  description?: ReactNode
  // 제목 오른쪽 버튼 등
  actions?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
}

// 제목이 있는 카드 섹션 (상세 화면의 정보 블록 등)
export default function SectionCard({ title, description, actions, children, className, contentClassName }: SectionCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {actions && <CardAction>{actions}</CardAction>}
      </CardHeader>
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  )
}
