// 라우트 handle 로 넘기는 페이지별 로딩·404 문구. AdminLayout 의 라우트 단위 경계에서 읽는다
export interface RouteHandle {
  loadingMessage?: string
  notFoundMessage?: string
}
