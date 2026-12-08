import { useCallback, useMemo, useState } from 'react'

const storageKey = (name) => `ff_columns:${name}`
const load = (name) => {
  try { return JSON.parse(localStorage.getItem(storageKey(name))) ?? [] } catch { return [] }
}
const save = (name, hidden) => {
  try { localStorage.setItem(storageKey(name), JSON.stringify(hidden)) } catch { /* storage unavailable */ }
}

/**
 * Which table columns the user wants to see, remembered in this browser per page.
 * Stores the HIDDEN keys, so columns added later show up by default.
 * At least one column always stays visible.
 */
export default function useColumnPrefs(name, columns) {
  const [hidden, setHidden] = useState(() => load(name))

  const visibleColumns = useMemo(() => columns.filter((c) => !hidden.includes(c.key)), [columns, hidden])

  const update = useCallback((next) => { setHidden(next); save(name, next) }, [name])

  const toggle = useCallback((key) => {
    if (hidden.includes(key)) return update(hidden.filter((k) => k !== key))
    if (visibleColumns.length > 1) update([...hidden, key])
  }, [hidden, visibleColumns.length, update])

  return { visibleColumns, isVisible: (key) => !hidden.includes(key), toggle, reset: () => update([]), canHide: visibleColumns.length > 1 }
}
