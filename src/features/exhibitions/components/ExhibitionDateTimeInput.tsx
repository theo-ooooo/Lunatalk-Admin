import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import FormField from '@/components/shared/FormField'

interface Props {
  label: string
  date: Date | undefined
  time: string
  setDate: (date: Date | undefined) => void
  setTime: (time: string) => void
  error?: string
}

export default function ExhibitionDateTimeInput({ label, date, time, setDate, setTime, error }: Props) {
  return (
    <FormField label={label} error={error}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <Calendar mode="single" selected={date} onSelect={setDate} className="w-fit rounded-md border" />
        <Input type="time" aria-label={`${label} 시각`} value={time} onChange={(e) => setTime(e.target.value)} className="tabular-nums sm:w-36" />
      </div>
    </FormField>
  )
}
