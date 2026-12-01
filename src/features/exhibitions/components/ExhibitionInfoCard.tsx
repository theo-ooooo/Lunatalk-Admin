import dayjs from 'dayjs'
import SectionCard from '@/components/shared/SectionCard'
import DescriptionList from '@/components/shared/DescriptionList'
import StatusBadge from '@/components/shared/StatusBadge'
import { VISIBILITY_BADGE } from '@/constants/visibility'
import type { Exhibition } from '../types'

export default function ExhibitionInfoCard({ exhibition }: { exhibition: Exhibition }) {
  return (
    <SectionCard title="기획전 정보">
      <DescriptionList
        items={[
          { label: '시작일시', value: dayjs(exhibition.startAt).format('YYYY-MM-DD HH:mm'), className: 'tabular-nums font-normal' },
          { label: '종료일시', value: exhibition.endAt ? dayjs(exhibition.endAt).format('YYYY-MM-DD HH:mm') : '무기한', className: 'tabular-nums font-normal' },
          { label: '노출 여부', value: <StatusBadge value={exhibition.visibility} map={VISIBILITY_BADGE} /> },
          { label: '전시 상품', value: `${exhibition.products.length}개`, className: 'tabular-nums' },
        ]}
      />
    </SectionCard>
  )
}
