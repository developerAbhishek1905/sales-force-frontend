import { FaSort, FaSortDown, FaSortUp } from 'react-icons/fa6'
import { cn } from '../../utils/cn'
import EmptyState from './EmptyState'

function SortIcon({ dir }) {
  if (dir === 'asc') return <FaSortUp size={12} />
  if (dir === 'desc') return <FaSortDown size={12} />
  return <FaSort size={12} className="opacity-40" />
}

/**
 * Generic table. Open for extension via `columns` config:
 * { key, header, render?(row), sortable? (default true), sortValue?(row) }
 * Sorting is controlled by the parent: pass `sort` ({ key, dir }) and `onSort(key)` to show the arrows.
 */
export default function Table({ columns, rows, rowKey = 'id', sort, onSort }) {
  if (!rows.length) return <EmptyState title="Nothing here yet" />
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-muted">
          <tr>
            {columns.map((c) => {
              const active = sort?.key === c.key
              const sortable = onSort && c.sortable !== false
              return (
                <th key={c.key} className="px-4 py-3 font-medium" aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}>
                  {sortable ? (
                    <button type="button" onClick={() => onSort(c.key)} title={`Sort by ${c.header}`}
                      className={cn('inline-flex items-center gap-1.5 whitespace-nowrap hover:text-ink', active && 'text-primary-600')}>
                      {c.header}
                      <SortIcon dir={active ? sort.dir : null} />
                    </button>
                  ) : c.header}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]} className="border-b border-line last:border-0 hover:bg-page">
              {columns.map((c) => <td key={c.key} className="px-4 py-3">{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
