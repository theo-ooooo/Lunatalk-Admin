import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import BrandMark from '@/components/shared/BrandMark'
import { useLoginForm } from '../hooks/useLoginForm'
import { AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const { register, handleSubmit, errors, loading, error } = useLoginForm()

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-muted/40 px-4 py-12">
      {/* 은은한 배경 강조 */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />

      <div className="relative w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <BrandMark className="mb-4 size-10 rounded-xl" />
          <h1 className="text-xl font-semibold tracking-tight">Lunatalk 관리자</h1>
          <p className="mt-1 text-sm text-muted-foreground">관리자 계정으로 로그인하세요.</p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="username">아이디</Label>
              <Input
                id="username"
                {...register('username', { required: '아이디를 입력하세요.' })}
                placeholder="아이디"
                autoComplete="username"
                autoFocus
                aria-invalid={!!errors.username}
                aria-describedby={errors.username ? 'username-error' : undefined}
                className="h-10"
              />
              {errors.username && (
                <p id="username-error" className="text-sm text-destructive">
                  {errors.username.message?.toString()}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                {...register('password', { required: '비밀번호를 입력하세요.' })}
                type="password"
                placeholder="비밀번호"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className="h-10"
              />
              {errors.password && (
                <p id="password-error" className="text-sm text-destructive">
                  {errors.password.message?.toString()}
                </p>
              )}
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <p>{error}</p>
              </div>
            )}

            <Button type="submit" className="h-10 w-full" disabled={loading}>
              {loading ? (
                <>
                  <Spinner className="text-current" />
                  로그인 중...
                </>
              ) : (
                '로그인'
              )}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">© Lunatalk. All rights reserved.</p>
      </div>
    </div>
  )
}
