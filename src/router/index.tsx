import { createBrowserRouter } from 'react-router'
import AdminLayout from '@/layouts/AdminLayout'
import LoginPage from '@/features/auth/pages/LoginPage'
import DashboardPage from '@/features/dashboard/pages/DashboardPage'
import ProductListPage from '@/features/products/pages/ProductListPage'
import MemberListPage from '@/features/members/pages/MemberListPage'
import OrderListPage from '@/features/orders/pages/OrderListPage'
import CategoryListPage from '@/features/categories/pages/CategoryListPage'
import RedirectIfAuthenticated from '@/features/auth/RedirectIfAuthenticated'
import RequireAuth from '@/features/auth/RequireAuth'
import LogoutPage from '@/features/auth/pages/LogoutPage'
import MemberDetailPage from '@/features/members/pages/MemberDetailPage'
import OrderDetailPage from '@/features/orders/pages/OrderDetailPage'
import ProductCreatePage from '@/features/products/pages/ProductCreatePage'
import ProductDetailPage from '@/features/products/pages/ProductDetailPage'
import ExhibitionListPage from '@/features/exhibitions/pages/ExhibitionListPage'
import ExhibitionCreatePage from '@/features/exhibitions/pages/ExhibitionCreatePage'
import InquiryListPage from '@/features/inquiries/pages/InquiryListPage'
import InquiryDetailPage from '@/features/inquiries/pages/InquiryDetailPage'
import ExhibitionDetailPage from '@/features/exhibitions/pages/ExhibitionDetailPage'
import ExhibitionEditPage from '@/features/exhibitions/pages/ExhibitionEditPage'
import RouteErrorState from '@/components/feedback/RouteErrorState'
import type { RouteHandle } from './handle'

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
            element: <DashboardPage />,
          },
          {
            path: '/products',
            element: <ProductListPage />,
          },
          {
            path: '/products/new',
            element: <ProductCreatePage />,
          },
          {
            path: '/products/:id',
            handle: { loadingMessage: '상품 정보를 불러오는 중입니다...', notFoundMessage: '존재하지 않는 상품입니다.' } satisfies RouteHandle,
            element: <ProductDetailPage />,
          },
          {
            path: '/members',
            element: <MemberListPage />,
          },
          {
            path: '/members/:id',
            handle: { loadingMessage: '회원 정보를 불러오는 중입니다...', notFoundMessage: '존재하지 않는 회원입니다.' } satisfies RouteHandle,
            element: <MemberDetailPage />,
          },
          {
            path: '/orders',
            element: <OrderListPage />,
          },
          {
            path: '/orders/:orderNumber',
            handle: { loadingMessage: '주문 정보를 불러오는 중입니다...', notFoundMessage: '주문 정보를 찾을 수 없습니다.' } satisfies RouteHandle,
            element: <OrderDetailPage />,
          },
          {
            path: '/categories',
            element: <CategoryListPage />,
          },
          {
            path: '/exhibitions',
            element: <ExhibitionListPage />,
          },
          {
            path: '/exhibitions/create',
            element: <ExhibitionCreatePage />,
          },
          {
            path: '/exhibitions/:exhibitionId',
            handle: { loadingMessage: '기획전을 불러오는 중입니다...', notFoundMessage: '기획전을 찾을 수 없습니다.' } satisfies RouteHandle,
            element: <ExhibitionDetailPage />,
          },
          {
            path: '/exhibitions/:exhibitionId/edit',
            handle: { loadingMessage: '기획전을 불러오는 중입니다...', notFoundMessage: '기획전을 찾을 수 없습니다.' } satisfies RouteHandle,
            element: <ExhibitionEditPage />,
          },
          {
            path: '/inquiries',
            element: <InquiryListPage />,
          },
          {
            path: '/inquiries/:id',
            handle: { loadingMessage: '문의를 불러오는 중입니다...', notFoundMessage: '문의를 찾을 수 없습니다' } satisfies RouteHandle,
            element: <InquiryDetailPage />,
          },
        ],
      },
      {
        path: '/logout',
        element: <LogoutPage />,
      },
    ],
  },
  {
    element: <RedirectIfAuthenticated />,
    errorElement: <RouteErrorState />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
])
