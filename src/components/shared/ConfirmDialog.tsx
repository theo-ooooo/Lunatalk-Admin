import { useState, type ReactNode } from 'react'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

interface ConfirmDialogProps {
  // 다이얼로그를 여는 요소 (Button 등, asChild 로 감싼다)
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'destructive' | 'default'
  // 외부 mutation 의 진행 상태. onConfirm 이 Promise 를 돌려주면 그 진행 중에도 자동으로 비활성화된다
  isPending?: boolean
  // Promise 를 돌려주면 끝날 때까지 다이얼로그를 열어 두고, 성공하면 닫는다 (실패하면 열린 채로 둔다)
  onConfirm: () => void | Promise<unknown>
}

// 삭제 등 되돌릴 수 없는 작업의 확인 다이얼로그
export default function ConfirmDialog({ trigger, title, description, confirmLabel = '삭제', cancelLabel = '취소', variant = 'destructive', isPending = false, onConfirm }: ConfirmDialogProps) {
  const [open, setOpen] = useState(false)
  const [running, setRunning] = useState(false)
  const pending = isPending || running

  const handleConfirm = async () => {
    const result = onConfirm()
    if (!(result instanceof Promise)) {
      setOpen(false)
      return
    }
    setRunning(true)
    try {
      await result
      setOpen(false)
    } catch {
      // 실패 안내는 mutation 쪽(전역·개별 onError)에서 한다
    } finally {
      setRunning(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{cancelLabel}</AlertDialogCancel>
          <Button variant={variant} onClick={handleConfirm} disabled={pending}>
            {confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
