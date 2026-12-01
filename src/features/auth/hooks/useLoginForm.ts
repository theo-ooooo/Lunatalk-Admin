import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'
import { isAxiosError } from 'axios'
import { login } from '../api'
import type { LoginRequest } from '../types'
import { useState } from 'react'

export function useLoginForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({ mode: 'onBlur' })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (data: LoginRequest) => {
    setLoading(true)
    setError(null)
    try {
      const res = await login(data)
      localStorage.setItem('accessToken', res.accessToken)
      localStorage.setItem('refreshToken', res.refreshToken)
      navigate(from, { replace: true })
    } catch (err) {
      console.log(err)
      const message = isAxiosError<{ data?: { message?: string } }>(err) ? err.response?.data?.data?.message : undefined
      setError(message || '서버에 에러가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    loading,
    error,
  }
}
