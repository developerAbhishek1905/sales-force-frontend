import { useCallback, useEffect, useState } from 'react'

/**
 * Loads rows from a resource (see services/createResource) and gives the row actions pages need.
 * `resource` must be a stable reference (create it at module level).
 *   reload()              refetch (shows the loading state)
 *   save(values, row?)    create, or update when `row` is given, then refresh
 *   toggleStatus(row)     Active <-> Inactive, then refresh
 *   remove(row)           delete, then refresh
 */
export default function useResourceList(resource) {
  const [state, setState] = useState({ rows: [], loading: true, error: null })

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { rows } = await resource.list()
      setState({ rows, loading: false, error: null })
    } catch (error) {
      setState({ rows: [], loading: false, error: error.message })
    }
  }, [resource])

  useEffect(() => { load() }, [load])

  // After a change, refresh without flashing the "Loading..." state.
  const refresh = () => load({ silent: true })

  const save = useCallback(async (values, row) => {
    await (row ? resource.update(row.id, values) : resource.create(values))
    await load({ silent: true })
  }, [resource, load])

  const toggleStatus = useCallback(async (row) => {
    await resource.update(row.id, { status: row.status === 'Active' ? 'INACTIVE' : 'ACTIVE' })
    await load({ silent: true })
  }, [resource, load])

  const remove = useCallback(async (row) => {
    await resource.remove(row.id)
    await load({ silent: true })
  }, [resource, load])

  return { ...state, reload: load, refresh, save, toggleStatus, remove }
}
