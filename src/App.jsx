import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './features/auth/LoginPage'
import { loggedOut, profileLoaded, selectAccess, selectIsAuthenticated } from './features/auth/authSlice'
import MainLayout from './components/layout/MainLayout'
import AppRoutes from './routes/AppRoutes'
import { UNAUTHORIZED_EVENT } from './services/api'
import { authService } from './services/authService'

export default function App() {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const access = useSelector(selectAccess)
  const [accessError, setAccessError] = useState(null)

  // Ask the server what this user's roles allow, on every app load, so permission changes apply without signing in again.
  const loadAccess = useCallback(async () => {
    setAccessError(null)
    try { dispatch(profileLoaded(await authService.me())) } catch (e) { if (e.status !== 401) setAccessError(e.message) }
  }, [dispatch])
  useEffect(() => { if (isAuthenticated) loadAccess() }, [isAuthenticated, loadAccess])

  // Any API call that comes back 401 (expired session) signs the user out.
  useEffect(() => {
    const onUnauthorized = () => dispatch(loggedOut())
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
  }, [dispatch])

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  // A session saved before permissions existed has no `access` until the server answers.
  if (!access) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-muted">
        {accessError ? (<><p className="text-danger">{accessError}</p><button type="button" onClick={loadAccess} className="text-primary-600 underline">Retry</button></>) : <p>Loading...</p>}
      </div>
    )
  }

  return (
    <MainLayout>
      <Routes>
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="*" element={<AppRoutes />} />
      </Routes>
    </MainLayout>
  )
}
