import { useState } from 'react'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import ListToolbar, { ToolbarSearchInput } from '@/components/shared/ListToolbar'
import { INQUIRY_STATUS_OPTIONS, INQUIRY_TYPE_OPTIONS } from '../constants'
import type { InquiryListParams, InquiryStatus, InquiryType } from '../types'

interface Props {
  onSearch: (filters: InquiryListParams) => void
}

// Select 는 빈 값을 항목으로 쓸 수 없어 "전체" 를 이 값으로 표시하고, 조회 조건에서는 undefined 로 바꾼다
const ALL = 'ALL'

export default function InquiryFilterForm({ onSearch }: Props) {
  const [form, setForm] = useState<Partial<InquiryListParams>>({
    type: undefined,
    status: undefined,
    memberUsername: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    onSearch({
      ...form,
      page: 0,
      size: 10,
    } as InquiryListParams)
  }

  const handleReset = () => {
    setForm({
      type: undefined,
      status: undefined,
      memberUsername: '',
    })
    onSearch({
      page: 0,
      size: 10,
    })
  }

  return (
    <ListToolbar onSubmit={handleSubmit} onReset={handleReset}>
      <ToolbarSearchInput label="회원 아이디" name="memberUsername" placeholder="회원 아이디" value={form.memberUsername || ''} onChange={handleChange} className="sm:w-52" />
      <Select value={form.type || ALL} onValueChange={(val) => setForm({ ...form, type: val === ALL ? undefined : (val as InquiryType) })}>
        <SelectTrigger aria-label="문의 타입" className="w-[calc(50%-0.25rem)] sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>전체 타입</SelectItem>
          {INQUIRY_TYPE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={form.status || ALL} onValueChange={(val) => setForm({ ...form, status: val === ALL ? undefined : (val as InquiryStatus) })}>
        <SelectTrigger aria-label="처리 상태" className="w-[calc(50%-0.25rem)] sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>전체 상태</SelectItem>
          {INQUIRY_STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ListToolbar>
  )
}
