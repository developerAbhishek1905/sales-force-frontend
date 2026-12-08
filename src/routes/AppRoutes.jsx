import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import NoAccess from '../components/common/NoAccess'
import { NAV_PAGES } from '../config/navigation'
import useAccess from '../hooks/useAccess'

// Pages are code-split: modules/<moduleKey>/pages/<Page>.jsx
const pageLoaders = import.meta.glob('../modules/*/pages/*.jsx')

const routes = NAV_PAGES.map(({ path, moduleKey, page }) => ({
  path,
  Page: lazy(pageLoaders[`../modules/${moduleKey}/pages/${page}.jsx`]),
}))

export default function AppRoutes() {
  const { can } = useAccess()
  // Only the pages this user's roles may view; anything else goes to the first allowed page.
  const allowed = routes.filter((r) => can(r.path, 'view'))
  const home = allowed[0]?.path
  if (!home) return <NoAccess />

  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <Routes>
        <Route path="/" element={<Navigate to={home} replace />} />
        {allowed.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<Navigate to={home} replace />} />
      </Routes>
    </Suspense>
  )
}
