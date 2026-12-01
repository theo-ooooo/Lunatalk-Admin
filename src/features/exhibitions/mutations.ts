import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { createExhibition, deleteExhibition, updateExhibition } from './api'
import { exhibitionKeys } from './queries'
import type { ExhibitionFormValues } from './schemas'

export function useCreateExhibition() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: ExhibitionFormValues) => createExhibition({ ...data, description: data.description ?? '' }),
    // 실패 안내는 전역 mutation 오류 토스트가 맡는다
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exhibitionKeys.all })
      toast.success('기획전 등록 완료')
      navigate('/exhibitions')
    },
  })
}

export function useUpdateExhibition(exhibitionId: number) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: ExhibitionFormValues) =>
      updateExhibition(exhibitionId, {
        ...data,
        description: data.description || '',
      }),
    onSuccess: () => {
      // 목록·상세 모두 무효화
      queryClient.invalidateQueries({ queryKey: exhibitionKeys.all })
      navigate(`/exhibitions/${exhibitionId}`)
    },
  })
}

export function useDeleteExhibition() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (exhibitionId: number) => deleteExhibition({ exhibitionId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exhibitionKeys.all })
    },
  })
}
