import { QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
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

const page = (load) => async () => ({ Component: (await load()).default })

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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: 'easeOut' }}>
        <LazyMotion features={loadMotion} strict>
          <RouterProvider router={router} />
        </LazyMotion>
      </MotionConfig>
    </QueryClientProvider>
  )
}
