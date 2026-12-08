import { useEffect, useState } from 'react'

/**
 * Options for a select, loaded from a resource.
 * remote = { resource, label(row) }  (keep it a stable, module-level object)
 * excludeId: leave this row out (e.g. a user cannot report to themself)
 * params: extra list filters, e.g. { categoryId: '3' } (options reload when they change)
 */
export default function useRemoteOptions(remote, excludeId, params) {
  const [options, setOptions] = useState([])
  const paramsKey = JSON.stringify(params ?? {})

  useEffect(() => {
    if (!remote) return undefined
    let alive = true
    remote.resource.list(JSON.parse(paramsKey))
      .then(({ rows }) => alive && setOptions(rows.filter((r) => r.id !== excludeId).map((r) => ({ value: String(r.id), label: remote.label(r), raw: r }))))
      .catch(() => alive && setOptions([]))
    return () => { alive = false }
  }, [remote, excludeId, paramsKey])

  return options
}
