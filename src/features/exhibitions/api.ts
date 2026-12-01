import dayjs from 'dayjs'
import { instance } from '@/lib/api'
import type { CreateExhibitionRequest, Exhibition } from './types'

export async function getExhibitions(): Promise<Exhibition[]> {
  const { data } = await instance.get('/exhibitions')
  return data.data
}

export async function deleteExhibition({ exhibitionId }: { exhibitionId: number }): Promise<void> {
  await instance.delete(`/exhibitions/${exhibitionId}`)
}

// 서버는 시간대 없는 LocalDateTime(한국 시간)으로 받는다.
// Date를 그대로 보내면 JSON 변환 시 UTC(…Z)가 되어 9시간 이른 값이 저장되므로, 브라우저 현지 시각 문자열로 보낸다.
const toLocalDateTime = (date: Date) => dayjs(date).format('YYYY-MM-DDTHH:mm:ss')

const toRequestBody = (request: CreateExhibitionRequest) => ({
  ...request,
  startAt: toLocalDateTime(request.startAt),
  endAt: toLocalDateTime(request.endAt),
})

export async function createExhibition(request: CreateExhibitionRequest): Promise<void> {
  await instance.post('/exhibitions', toRequestBody(request))
}

export async function getExhibition(exhibitionId: number): Promise<Exhibition> {
  const { data } = await instance.get(`/exhibitions/${exhibitionId}`)
  return data.data
}

export async function updateExhibition(exhibitionId: number, request: CreateExhibitionRequest): Promise<void> {
  await instance.put(`/exhibitions/${exhibitionId}`, toRequestBody(request))
}
