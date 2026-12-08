import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { cn } from '../../utils/cn'
import SearchSelect from './SearchSelect'

const SIZES = [10, 25, 50]

function PageButton({ active, disabled, children, ...props }) {
  return (
    <button type="button" disabled={disabled}
      className={cn('flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm transition-colors disabled:opacity-40',
        active ? 'bg-primary-600 text-white' : 'text-ink hover:bg-page')}
      {...props}>
      {children}
    </button>
  )
}

/** Footer for tables: range text, page-size picker and page buttons. */
export default function Pagination({ page, pageSize, total, onPageChange, onPageSizeChange }) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const start = Math.max(1, Math.min(page - 2, pageCount - 4))
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => start + i)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm text-muted">
      <div className="flex items-center gap-3">
        <span>Showing {from}–{to} of {total}</span>
        <SearchSelect compact searchable={false} clearable={false} value={pageSize}
          options={SIZES.map((s) => ({ value: s, label: `${s} / page` }))} onChange={(v) => onPageSizeChange(Number(v))} />
      </div>
      <div className="flex items-center gap-1">
        <PageButton disabled={page === 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page"><FaChevronLeft size={11} /></PageButton>
        {pages.map((n) => <PageButton key={n} active={n === page} onClick={() => onPageChange(n)}>{n}</PageButton>)}
        <PageButton disabled={page === pageCount} onClick={() => onPageChange(page + 1)} aria-label="Next page"><FaChevronRight size={11} /></PageButton>
      </div>
    </div>
  )
}
