import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { selectAccess } from '../features/auth/authSlice'

const FLAG = { view: 'canView', add: 'canAdd', edit: 'canEdit', delete: 'canDelete' }

/**
 * What the signed-in user may do, from their roles (the superadmin role may do everything).
 *   can(path, action)  action: 'view' | 'add' | 'edit' | 'delete'
 *   ready              false until the server has told us (old saved sessions have no `access` yet)
 */
export default function useAccess() {
  const access = useSelector(selectAccess)
  return useMemo(() => ({
    ready: Boolean(access),
    superAdmin: Boolean(access?.superAdmin),
    can: (path, action = 'view') => Boolean(access && (access.superAdmin || access.pages?.[path]?.[FLAG[action]])),
  }), [access])
}

/** The same, for the page being shown: { canView, canAdd, canEdit, canDelete }. */
export function usePageAccess() {
  const { pathname } = useLocation()
  const { can } = useAccess()
  const path = pathname.replace(/\/+$/, '') || '/'
  return { canView: can(path, 'view'), canAdd: can(path, 'add'), canEdit: can(path, 'edit'), canDelete: can(path, 'delete') }
}
