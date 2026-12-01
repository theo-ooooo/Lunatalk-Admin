import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { createExhibition, deleteExhibition, updateExhibition } from './api'
import { exhibitionKeys } from './queries'
import type { CreateExhibitionRequest } from './types'
import type { ExhibitionFormValues } from './schemas'

export function useCreateExhibition() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (request: CreateExhibitionRequest) => createExhibition(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: exhibitionKeys.all })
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
