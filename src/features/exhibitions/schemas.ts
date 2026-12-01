import * as z from 'zod'
import { VISIBILITY } from '@/types/common'
import type { Exhibition } from './types'

export const exhibitionSchema = z
  .object({
    title: z.string().min(1, '기획전 이름을 입력해주세요.'),
    description: z.string().optional(),
    visibility: z.enum(VISIBILITY),
    productIds: z.array(z.number()).min(1, '상품을 1개 이상 선택해주세요.'),
    startAt: z.date(),
    endAt: z.date(),
  })
  .superRefine((data, ctx) => {
    if (data.endAt <= data.startAt) {
      ctx.addIssue({
        path: ['endAt'],
        code: 'custom',
        message: '종료일은 시작일 이후여야 합니다.',
      })
    }
  })

export type ExhibitionFormValues = z.infer<typeof exhibitionSchema>

// 조회한 기획전을 수정 폼 초기값으로 바꾼다
export function toExhibitionFormValues(exhibition: Exhibition): ExhibitionFormValues {
  return {
    title: exhibition.title,
    description: exhibition.description,
    visibility: exhibition.visibility === VISIBILITY.VISIBLE ? VISIBILITY.VISIBLE : VISIBILITY.HIDDEN,
    productIds: exhibition.products.map((p) => p.product.productId),
    startAt: new Date(exhibition.startAt),
    endAt: new Date(exhibition.endAt),
  }
}
