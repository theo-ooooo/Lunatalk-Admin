import type { Order } from '@/features/orders/types'
import type { PageResponse } from '@/types/common'

export interface Member {
  memberId: number
  username: string
  nickname: string
  phone: string
  email: string
  profileImgUrl: string | null
  createdAt: string
}

export type MembersPageResponse = PageResponse<Member[]>

export type MemberOrdersPageResponse = PageResponse<Order[]>
