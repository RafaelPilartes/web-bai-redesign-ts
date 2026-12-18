import { createBrowserRouter, Outlet, RouterProvider, type RouteObject } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { Providers } from './components/layout/Providers'
import { ROUTES } from './constants/routes'
import { ApoioPage } from './pages/ApoioPage'
import { BaiDirectoPage } from './pages/BaiDirectoPage'
import { CambioPage } from './pages/CambioPage'
import { EmpresasPage } from './pages/EmpresasPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ParticularesPage } from './pages/ParticularesPage'
import { SegurancaPage } from './pages/SegurancaPage'
import { TermosPage } from './pages/TermosPage'
import { TransferenciasPage } from './pages/TransferenciasPage'

const pages: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: ROUTES.personal.slice(1), element: <ParticularesPage /> },
  { path: ROUTES.business.slice(1), element: <EmpresasPage /> },
  { path: ROUTES.directo.slice(1), element: <BaiDirectoPage /> },
  { path: ROUTES.transfers.slice(1), element: <TransferenciasPage /> },
  { path: ROUTES.exchange.slice(1), element: <CambioPage /> },
  { path: ROUTES.security.slice(1), element: <SegurancaPage /> },
  { path: ROUTES.support.slice(1), element: <ApoioPage /> },
  { path: ROUTES.terms.slice(1), element: <TermosPage /> },
]

function Root() {
  return (
    <Providers>
      <Outlet />
    </Providers>
  )
}

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      {
        element: <AppLayout />,
        children: [
          ...pages,
          // Same pages in English under /en.
          { path: 'en', children: pages.map((p) => ({ ...p })) },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
