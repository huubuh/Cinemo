import { QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import { type ComponentType, lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import { logout } from './features/auth/authApi.ts'
import { GuestOnly, RequireAuth, RequireRole } from './features/auth/guards.tsx'
import { seatSelectionLoader } from './features/booking/seatSelectionLoader.ts'
import { queryClient } from './lib/queryClient.ts'
import HomePage from './pages/HomePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header onLogout={logout} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

function BookingLayout() {
  return (
    <main>
      <Outlet />
      <ScrollRestoration />
    </main>
  )
}

const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

const Toaster = lazy(() => import('./components/ui/sonner.tsx'))

const loadMotion = () => import('./lib/motionFeatures.ts').then((module) => module.default)

const router = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: () => null,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/movies', lazy: page(() => import('./pages/MoviesPage.tsx')) },
      { path: '/movies/:id', lazy: page(() => import('./pages/MovieDetailPage.tsx')) },
      { path: '/cinemas', lazy: page(() => import('./pages/CinemasPage.tsx')) },
      { path: '/cinemas/:id', lazy: page(() => import('./pages/CinemaDetailPage.tsx')) },
      { path: '/promotions', lazy: page(() => import('./pages/PromotionsPage.tsx')) },
      { path: '/promotions/:id', lazy: page(() => import('./pages/PromotionDetailPage.tsx')) },
      { path: '/gifts', lazy: page(() => import('./pages/GiftsPage.tsx')) },
      { path: '/forgot-password', lazy: page(() => import('./pages/ForgotPasswordPage.tsx')) },
      { path: '/reset-password', lazy: page(() => import('./pages/ResetPasswordPage.tsx')) },
      {
        element: <GuestOnly />,
        children: [
          { path: '/login', lazy: page(() => import('./pages/LoginPage.tsx')) },
          { path: '/register', lazy: page(() => import('./pages/RegisterPage.tsx')) },
          { path: '/verify-email', lazy: page(() => import('./pages/VerifyEmailPage.tsx')) },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          { path: '/account', lazy: page(() => import('./pages/AccountPage.tsx')) },
          { path: '/bookings', lazy: page(() => import('./pages/BookingsPage.tsx')) },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <BookingLayout />,
    HydrateFallback: () => null,
    children: [
      {
        path: '/showtimes/:id',
        lazy: page(() => import('./pages/SeatSelectionPage.tsx')),
        loader: seatSelectionLoader,
        // Chọn ghế chỉ đổi query
        shouldRevalidate: ({ currentParams, nextParams }) => currentParams.id !== nextParams.id,
      },
      {
        element: <RequireAuth />,
        children: [
          { path: '/bookings/:id', lazy: page(() => import('./pages/BookingPage.tsx')) },
          { path: '/bookings/:id/products', lazy: page(() => import('./pages/BookingProductsPage.tsx')) },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    HydrateFallback: () => null,
    children: [
      {
        element: <RequireRole role="ADMIN" />,
        children: [
          {
            path: '/admin',
            lazy: page(() => import('./pages/admin/AdminLayout.tsx')),
            children: [
              { index: true, element: <Navigate to="movies" replace /> },
              {
                path: 'movies',
                lazy: page(() => import('./pages/admin/MoviesPage.tsx')),
                children: [
                  { path: 'new', lazy: page(() => import('./pages/admin/MovieDialog.tsx')) },
                  { path: ':id', lazy: page(() => import('./pages/admin/MovieDialog.tsx')) },
                ],
              },
              { path: 'categories', lazy: page(() => import('./pages/admin/CategoriesPage.tsx')) },
              { path: 'cinemas', lazy: page(() => import('./pages/admin/CinemasPage.tsx')) },
              { path: 'cinemas/:id', lazy: page(() => import('./pages/admin/CinemaPage.tsx')) },
              { path: 'cinemas/:id/rooms/:roomId', lazy: page(() => import('./pages/admin/RoomLayoutPage.tsx')) },
              { path: 'showtimes', lazy: page(() => import('./pages/admin/ShowtimesPage.tsx')) },
              { path: 'products', lazy: page(() => import('./pages/admin/ProductsPage.tsx')) },
              { path: 'promotions', lazy: page(() => import('./pages/admin/PromotionsPage.tsx')) },
              { path: 'coupons', lazy: page(() => import('./pages/admin/CouponsPage.tsx')) },
              { path: 'gifts', lazy: page(() => import('./pages/admin/GiftsPage.tsx')) },
              { path: 'bookings', lazy: page(() => import('./pages/admin/BookingsPage.tsx')) },
              { path: 'refunds', lazy: page(() => import('./pages/admin/RefundsPage.tsx')) },
              { path: 'shifts', lazy: page(() => import('./pages/admin/ShiftsPage.tsx')) },
              { path: 'reviews', lazy: page(() => import('./pages/admin/ReviewsPage.tsx')) },
              { path: 'accounts', lazy: page(() => import('./pages/admin/AccountsPage.tsx')) },
              { path: '*', element: <NotFoundPage /> },
            ],
          },
        ],
      },
      {
        element: <RequireRole role="STAFF" />,
        children: [
          {
            path: '/staff',
            lazy: page(() => import('./pages/staff/StaffLayout.tsx')),
            children: [
              { index: true, element: <Navigate to="sell" replace /> },
              { path: 'sell', lazy: page(() => import('./pages/staff/SellPage.tsx')) },
              { path: 'check-in', lazy: page(() => import('./pages/staff/CheckInPage.tsx')) },
              { path: 'delivery', lazy: page(() => import('./pages/staff/DeliveryPage.tsx')) },
              { path: 'refund', lazy: page(() => import('./pages/staff/RefundPage.tsx')) },
              { path: 'stock', lazy: page(() => import('./pages/staff/StockPage.tsx')) },
              { path: 'shift', lazy: page(() => import('./pages/staff/ShiftPage.tsx')) },
              { path: 'shift/:code', lazy: page(() => import('./pages/staff/OrderPage.tsx')) },
              { path: '*', element: <NotFoundPage /> },
            ],
          },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: 'easeOut' }}>
        <LazyMotion features={loadMotion} strict>
          <RouterProvider router={router} />
          <Suspense>
            <Toaster />
          </Suspense>
        </LazyMotion>
      </MotionConfig>
    </QueryClientProvider>
  )
}
