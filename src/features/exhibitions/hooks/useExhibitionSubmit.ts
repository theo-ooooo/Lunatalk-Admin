import { toast } from 'sonner'
import type { ExhibitionFormValues } from '../schemas'
import { useCreateExhibition } from '../mutations'

export const useExhibitionSubmit = () => {
  const { mutate: createMutate } = useCreateExhibition()
  return async (data: ExhibitionFormValues) => {
    try {
      console.log('✅ 제출 데이터', data)
      createMutate({ ...data, description: data.description ?? '' })
      toast.success('기획전 등록 완료')
    } catch {
      toast.error('등록 실패')
    }
  }
}
