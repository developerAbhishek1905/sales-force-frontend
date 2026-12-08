import { useMemo, useState } from 'react'

const matches = (row, f, value) => {
  if (f.match) return f.match(row, value)
  const field = f.field ?? f.name
  switch (f.type) {
    case 'search': return Object.values(row).join(' ').toLowerCase().includes(value.toLowerCase())
    case 'date': return f.op === 'lte' ? String(row[field]) <= value : String(row[field]) >= value
    default: return String(row[field]) === value
  }
}

const isBlank = (v) => v === null || v === undefined || v === ''
const compareValues = (a, b) =>
  typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' })

/**
 * Draft filter values (edited in the bar) vs applied values (used on rows),
 * plus sorting and pagination. Single responsibility: data logic, no UI.
 * columns: used for `sortValue(row)` overrides. Clicking a column cycles: ascending -> descending -> none.
 */
export default function useFilteredTable(rows, filters, { columns = [], initialPageSize = 10 } = {}) {
  const [draft, setDraft] = useState({})
  const [applied, setApplied] = useState({})
  const [sort, setSort] = useState(null) // { key, dir: 'asc' | 'desc' }
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)

  // Filtered, then sorted: this is also what Export writes.
  const filtered = useMemo(() => {
    const result = rows.filter((row) => filters.every((f) => !applied[f.name] || matches(row, f, applied[f.name])))
    if (!sort) return result
    const column = columns.find((c) => c.key === sort.key)
    const valueOf = (row) => (column?.sortValue ? column.sortValue(row) : row[sort.key])
    const direction = sort.dir === 'asc' ? 1 : -1
    return [...result].sort((x, y) => {
      const a = valueOf(x)
      const b = valueOf(y)
      if (isBlank(a) || isBlank(b)) return isBlank(a) === isBlank(b) ? 0 : isBlank(a) ? 1 : -1 // blanks always last
      return compareValues(a, b) * direction
    })
  }, [rows, filters, applied, sort, columns])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return {
    draft,
    setField: (name, value) => setDraft((d) => ({ ...d, [name]: value })),
    apply: () => { setApplied(draft); setPage(1) },
    reset: () => { setDraft({}); setApplied({}); setPage(1) },
    filteredRows: filtered,
    sort,
    toggleSort: (key) => {
      setSort((current) => (current?.key !== key ? { key, dir: 'asc' } : current.dir === 'asc' ? { key, dir: 'desc' } : null))
      setPage(1)
    },
    total: filtered.length,
    pageRows,
    page: safePage,
    pageSize,
    setPage,
    setPageSize: (n) => { setPageSize(n); setPage(1) },
  }
}
