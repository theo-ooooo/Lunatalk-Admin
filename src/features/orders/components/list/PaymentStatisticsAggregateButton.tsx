import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { RefreshCw, CheckCircle } from 'lucide-react'
import { useAggregatePaymentStatistics } from '../../mutations'
import { toast } from 'sonner'

export default function PaymentStatisticsAggregateButton() {
  const [date, setDate] = useState(() => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  })
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)

  const { mutate, isPending } = useAggregatePaymentStatistics()

  const handleAggregate = () => {
    if (!date) {
      toast.error('날짜를 선택해주세요.')
      return
    }
    mutate(date, {
      onSuccess: () => {
        setIsSuccessModalOpen(true)
      },
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <>
      <div className="flex w-full items-center gap-2 sm:w-auto">
        <Input type="date" aria-label="결제 통계 집계 날짜" value={date} onChange={(e) => setDate(e.target.value)} className="flex-1 tabular-nums sm:w-40 sm:flex-none" />
        <Button onClick={handleAggregate} disabled={isPending} variant="outline">
          <RefreshCw className={isPending ? 'animate-spin' : undefined} />
          결제 통계 갱신
        </Button>
      </div>

      <Dialog open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10">
                <CheckCircle className="size-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <DialogTitle>결제 통계 갱신 완료</DialogTitle>
            </div>
            <DialogDescription className="pt-2">{formatDate(date)}의 결제 통계가 성공적으로 갱신되었습니다.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setIsSuccessModalOpen(false)}>확인</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
