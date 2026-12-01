import { createBrowserRouter } from 'react-router'
import AdminLayout from '@/layouts/AdminLayout'
import RedirectIfAuthenticated from '@/features/auth/RedirectIfAuthenticated'
import RequireAuth from '@/features/auth/RequireAuth'
import RouteErrorState from '@/components/feedback/RouteErrorState'
import type { RouteHandle } from './handle'

// 페이지별로 코드를 나눠 첫 로딩 번들을 줄인다. 라우트로 이동할 때 해당 페이지 청크를 불러온다
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    element: <RequireAuth />,
    errorElement: <RouteErrorState />,
    children: [
      {
        path: '/',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            lazy: page(() => import('@/features/dashboard/pages/DashboardPage')),
          },
          {
            path: '/products',
            lazy: page(() => import('@/features/products/pages/ProductListPage')),
          },
          {
            path: '/products/new',
            lazy: page(() => import('@/features/products/pages/ProductCreatePage')),
          },
          {
            path: '/products/:id',
            handle: { loadingMessage: '상품 정보를 불러오는 중입니다...', notFoundMessage: '존재하지 않는 상품입니다.' } satisfies RouteHandle,
            lazy: page(() => import('@/features/products/pages/ProductDetailPage')),
          },
          {
            path: '/members',
            lazy: page(() => import('@/features/members/pages/MemberListPage')),
          },
          {
            path: '/members/:id',
            handle: { loadingMessage: '회원 정보를 불러오는 중입니다...', notFoundMessage: '존재하지 않는 회원입니다.' } satisfies RouteHandle,
            lazy: page(() => import('@/features/members/pages/MemberDetailPage')),
          },
          {
            path: '/orders',
            lazy: page(() => import('@/features/orders/pages/OrderListPage')),
          },
          {
            path: '/orders/:orderNumber',
            handle: { loadingMessage: '주문 정보를 불러오는 중입니다...', notFoundMessage: '주문 정보를 찾을 수 없습니다.' } satisfies RouteHandle,
            lazy: page(() => import('@/features/orders/pages/OrderDetailPage')),
          },
          {
            path: '/categories',
            lazy: page(() => import('@/features/categories/pages/CategoryListPage')),
          },
          {
            path: '/exhibitions',
            lazy: page(() => import('@/features/exhibitions/pages/ExhibitionListPage')),
          },
          {
            path: '/exhibitions/create',
            lazy: page(() => import('@/features/exhibitions/pages/ExhibitionCreatePage')),
          },
          {
            path: '/exhibitions/:exhibitionId',
            handle: { loadingMessage: '기획전을 불러오는 중입니다...', notFoundMessage: '기획전을 찾을 수 없습니다.' } satisfies RouteHandle,
            lazy: page(() => import('@/features/exhibitions/pages/ExhibitionDetailPage')),
          },
          {
            path: '/exhibitions/:exhibitionId/edit',
            handle: { loadingMessage: '기획전을 불러오는 중입니다...', notFoundMessage: '기획전을 찾을 수 없습니다.' } satisfies RouteHandle,
            lazy: page(() => import('@/features/exhibitions/pages/ExhibitionEditPage')),
          },
          {
            path: '/inquiries',
            lazy: page(() => import('@/features/inquiries/pages/InquiryListPage')),
          },
          {
            path: '/inquiries/:id',
            handle: { loadingMessage: '문의를 불러오는 중입니다...', notFoundMessage: '문의를 찾을 수 없습니다' } satisfies RouteHandle,
            lazy: page(() => import('@/features/inquiries/pages/InquiryDetailPage')),
          },
        ],
      },
      {
        path: '/logout',
        lazy: page(() => import('@/features/auth/pages/LogoutPage')),
      },
    ],
  },
  {
    element: <RedirectIfAuthenticated />,
    errorElement: <RouteErrorState />,
    children: [
      {
        path: '/login',
        lazy: page(() => import('@/features/auth/pages/LoginPage')),
      },
    ],
  },
])
