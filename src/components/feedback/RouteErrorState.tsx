import { isRouteErrorResponse, useRouteError } from 'react-router'
import ErrorState from './ErrorState'

// 라우터 errorElement. 페이지 경계 밖에서 난 렌더링 오류나 없는 경로를 React Router 기본 화면 대신 보여준다
export default function RouteErrorState() {
  const error = useRouteError()

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <ErrorState error={error} message="페이지를 찾을 수 없습니다." className="min-h-svh" />
  }

  return <ErrorState error={error} message="문제가 발생했습니다." onRetry={() => window.location.reload()} className="min-h-svh" />
}
