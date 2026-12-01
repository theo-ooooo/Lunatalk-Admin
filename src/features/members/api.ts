import { instance } from '@/lib/api'
import type { Member, MemberOrdersPageResponse, MembersPageResponse } from './types'

const PAGE_SIZE = 10

export async function getMembers(page: number): Promise<MembersPageResponse> {
  const { data } = await instance.get('/members', { params: { page, size: PAGE_SIZE } })
  return data.data
}

export async function getMemberDetail(memberId: number): Promise<Member> {
  const { data } = await instance.get(`/members/${memberId}`)
  return data.data
}

export async function getMemberOrders(memberId: number, page: number): Promise<MemberOrdersPageResponse> {
  const { data } = await instance.get(`/members/${memberId}/orders`, { params: { page, size: PAGE_SIZE } })
  return data.data
}
