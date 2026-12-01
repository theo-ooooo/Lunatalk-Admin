import dayjs from 'dayjs'
import { Calendar, Clock, Eye, EyeOff } from 'lucide-react'
import SectionCard from '@/components/shared/SectionCard'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import { VISIBILITY } from '@/types/common'
import type { Exhibition } from '../types'

export default function ExhibitionInfoCard({ exhibition }: { exhibition: Exhibition }) {
  const visible = exhibition.visibility === VISIBILITY.VISIBLE

  return (
    <SectionCard title="기획전 정보" contentClassName="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">시작일:</span>
          <span>{dayjs(exhibition.startAt).format('YYYY-MM-DD HH:mm')}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium">종료일:</span>
          <span>{dayjs(exhibition.endAt).format('YYYY-MM-DD HH:mm')}</span>
        </div>
        <div className="flex items-center gap-2">
          {visible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-red-500" />}
          <span className="font-medium">노출 여부:</span>
          <StatusBadge value={exhibition.visibility} map={VISIBILITY_BADGE} />
        </div>
      </div>
    </SectionCard>
  )
}
