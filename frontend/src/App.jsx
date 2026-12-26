import { QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { GuestOnly, RequireAdmin, RequireAuth } from './features/auth/guards.jsx'
import { seatSelectionLoader } from './features/booking/seatSelectionLoader.js'
import { queryClient } from './lib/queryClient.js'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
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

const page = (load) => async () => ({ Component: (await load()).default })

const Toaster = lazy(() => import('./components/ui/sonner.jsx'))

const loadMotion = () => import('./lib/motionFeatures.js').then((module) => module.default)

const router = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: () => null,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/movies', lazy: page(() => import('./pages/MoviesPage.jsx')) },
      { path: '/movies/:id', lazy: page(() => import('./pages/MovieDetailPage.jsx')) },
      { path: '/cinemas', lazy: page(() => import('./pages/CinemasPage.jsx')) },
      { path: '/cinemas/:id', lazy: page(() => import('./pages/CinemaDetailPage.jsx')) },
      { path: '/forgot-password', lazy: page(() => import('./pages/ForgotPasswordPage.jsx')) },
      { path: '/reset-password', lazy: page(() => import('./pages/ResetPasswordPage.jsx')) },
      {
        element: <GuestOnly />,
        children: [
          { path: '/login', lazy: page(() => import('./pages/LoginPage.jsx')) },
          { path: '/register', lazy: page(() => import('./pages/RegisterPage.jsx')) },
          { path: '/verify-email', lazy: page(() => import('./pages/VerifyEmailPage.jsx')) },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          { path: '/account', lazy: page(() => import('./pages/AccountPage.jsx')) },
          { path: '/bookings', lazy: page(() => import('./pages/BookingsPage.jsx')) },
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
        lazy: page(() => import('./pages/SeatSelectionPage.jsx')),
        loader: seatSelectionLoader,
        // Chọn ghế chỉ đổi query
        shouldRevalidate: ({ currentParams, nextParams }) => currentParams.id !== nextParams.id,
      },
      {
        element: <RequireAuth />,
        children: [{ path: '/bookings/:id', lazy: page(() => import('./pages/BookingPage.jsx')) }],
      },
    ],
  },
  {
    element: <RequireAuth />,
    HydrateFallback: () => null,
    children: [
      {
        element: <RequireAdmin />,
        children: [
          {
            path: '/admin',
            lazy: page(() => import('./pages/admin/AdminLayout.jsx')),
            children: [
              { index: true, element: <Navigate to="movies" replace /> },
              { path: 'movies', lazy: page(() => import('./pages/admin/MoviesPage.jsx')) },
              { path: 'movies/new', lazy: page(() => import('./pages/admin/MovieFormPage.jsx')) },
              { path: 'movies/:id', lazy: page(() => import('./pages/admin/MovieFormPage.jsx')) },
              { path: 'categories', lazy: page(() => import('./pages/admin/CategoriesPage.jsx')) },
              { path: 'cinemas', lazy: page(() => import('./pages/admin/CinemasPage.jsx')) },
              { path: 'cinemas/:id', lazy: page(() => import('./pages/admin/CinemaPage.jsx')) },
              { path: 'cinemas/:id/rooms/:roomId', lazy: page(() => import('./pages/admin/RoomLayoutPage.jsx')) },
              { path: 'showtimes', lazy: page(() => import('./pages/admin/ShowtimesPage.jsx')) },
              { path: 'products', lazy: page(() => import('./pages/admin/ProductsPage.jsx')) },
              { path: 'accounts', lazy: page(() => import('./pages/admin/AccountsPage.jsx')) },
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
