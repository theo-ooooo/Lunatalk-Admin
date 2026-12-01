import { useState } from 'react'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import ListToolbar, { ToolbarSearchInput } from '@/components/shared/ListToolbar'
import { ORDER_STATUSES } from '../../constants'

import type { OrderFilterParams } from '../../types'

interface Props {
  onSearch: (filters: OrderFilterParams) => void
}

const EMPTY_FORM: OrderFilterParams = {
  orderNumber: '',
  status: '',
  email: '',
  phone: '',
  username: '',
}

// Select 는 빈 값을 항목으로 쓸 수 없어 "전체" 를 이 값으로 표시하고, 조회 조건에서는 빈 문자열로 바꾼다
const ALL_STATUS = 'ALL'

export default function OrderFilterForm({ onSearch }: Props) {
  const [form, setForm] = useState<OrderFilterParams>(EMPTY_FORM)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleReset = () => {
    setForm(EMPTY_FORM)
    onSearch({})
  }

  return (
    <ListToolbar onSubmit={() => onSearch(form)} onReset={handleReset}>
      <ToolbarSearchInput label="주문번호" name="orderNumber" placeholder="주문번호" value={form.orderNumber} onChange={handleChange} className="sm:w-44" />
      <ToolbarSearchInput label="아이디" name="username" placeholder="아이디" value={form.username} onChange={handleChange} className="max-sm:w-[calc(50%-0.25rem)] sm:w-36" />
      <ToolbarSearchInput label="이메일" name="email" placeholder="이메일" value={form.email} onChange={handleChange} className="max-sm:w-[calc(50%-0.25rem)] sm:w-44" />
      <ToolbarSearchInput label="전화번호" name="phone" placeholder="전화번호" value={form.phone} onChange={handleChange} className="max-sm:w-[calc(50%-0.25rem)] sm:w-40" />
      <Select value={form.status || ALL_STATUS} onValueChange={(val) => setForm({ ...form, status: val === ALL_STATUS ? '' : val })}>
        <SelectTrigger aria-label="주문 상태" className="w-[calc(50%-0.25rem)] sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_STATUS}>전체 상태</SelectItem>
          {ORDER_STATUSES.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ListToolbar>
  )
}
