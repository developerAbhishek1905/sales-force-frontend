// API clients for Settings (module-level so identities stay stable).
import { request } from '../../services/api'
import { createResource } from '../../services/createResource'

export const roles = createResource('/settings/roles')

// Role permissions: one matrix per role  [{ page, canView, canAdd, canEdit, canDelete }]
export const permissions = {
  get: async (roleId) => (await request(`/settings/permissions/${roleId}`)).data,
  save: async (roleId, rows) => (await request(`/settings/permissions/${roleId}`, { method: 'PUT', body: { permissions: rows } })).data,
}

export const roleOptions = { resource: roles, label: (r) => r.name }
