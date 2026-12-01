import { useEffect, useState } from 'react'
import type { UseFormSetValue } from 'react-hook-form'
import type { ExhibitionFormValues } from '../schemas'

// initial 이 있으면 그 날짜·시각으로 시작한다 (수정 폼)
export function useDateTimeInput(field: 'startAt' | 'endAt', setValue: UseFormSetValue<ExhibitionFormValues>, initial?: Date) {
  const [date, setDate] = useState<Date | undefined>(initial)
  const [time, setTime] = useState(() => (initial ? initial.toTimeString().slice(0, 5) : '00:00'))

  useEffect(() => {
    if (date && time) {
      const [h, m] = time.split(':').map(Number)
      const merged = new Date(date)
      merged.setHours(h, m, 0, 0)
      setValue(field, merged, { shouldValidate: true })
    }
  }, [date, time, field, setValue])

  return { date, time, setDate, setTime }
}
