import { Approval } from './pages/auth/Approval'
import { prefs } from './display'
import { localize } from './display'
import Policy from './pages/public/Policy'
import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
const Workspace = lazy(() => import('./pages/Workspace'))
import Account from './pages/auth/Account'
import SignIn from './pages/auth/SignInPage'
import Welcome from './pages/public/WelcomePage'
import { homes, useSession } from './api/client'
const DemoRoutes = import.meta.env.DEV ? lazy(() => import('./DemoRoutes')) : null

function Pages({ demo }: { demo: boolean }) {
  const user = useSession((s) => s.user)
  const home = user?.user_role === 'CITIZEN' && user.application_status === 'PENDING' ? '/home-dashboard' : user ? homes[user.user_role] : '/sign-in'
  const language = prefs(s=>s.hindi?'hi':'en')
  const location = useLocation()
  useLayoutEffect(() => {
    const title = location.pathname.slice(1).replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase())
    document.documentElement.lang = language
    document.title = language==='hi' ? 'AidNexus' : title ? title + ' | AidNexus' : 'AidNexus'
    window.scrollTo(0, 0)
  }, [location,language])
  return (
    <Suspense
      key={demo ? location.key : 'live'}
      fallback={
        <p role="status" className="p-lg">
          {localize("Loading AidNexus…")}
        </p>
      }
    >
      {demo && DemoRoutes ? (
        <DemoRoutes />
      ) : (
        <Routes>
          <Route path="/application-submitted" element={user ? <Navigate replace to={home} /> : location.state?.role === 'PROVIDER' || location.state?.role === 'VOLUNTEER'
            ? <Approval provider={location.state.role === 'PROVIDER'} /> : <Navigate replace to={home} />} />
          <Route path="/privacy" element={<Policy privacy />} />
          <Route path="/terms" element={<Policy />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/screens" element={<Navigate replace to="/" />} />
          <Route path="/demo/*" element={<Navigate replace to="/" />} />
          <Route path="/sign-in" element={user ? <Navigate replace to={home} /> : <SignIn demo={false} />} />
          {['/create-account', '/forgot-password', '/reset-password'].map((path) => (
            <Route
              key={path}
              path={path}
              element={user ? <Navigate replace to={home} /> : <Account key={path} />}
            />
          ))}
          <Route path="/" element={<Navigate replace to={user ? home : '/welcome'} />} />
          <Route
            path="*"
            element={user ? <Workspace key={user.id} user={user} /> : <Navigate replace to="/sign-in" />}
          />
        </Routes>
      )}
    </Suspense>
  )
}

export default function App() {
  const demo = import.meta.env.DEV && window.location.pathname.startsWith('/demo/')
  return (
    <BrowserRouter basename={demo ? '/demo' : '/'}>
      <Pages demo={demo} />
    </BrowserRouter>
  )
}
