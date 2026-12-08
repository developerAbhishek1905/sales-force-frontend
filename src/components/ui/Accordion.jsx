import { FaCheck, FaChevronDown } from 'react-icons/fa6'
import { cn } from '../../utils/cn'

/**
 * One collapsible card: header (step number, title, "filled / total" badge, chevron) and its content.
 * `step` shows a number circle; `complete` turns it into a green tick.
 */
export default function Accordion({ title, step, badge, open, onToggle, invalid, complete, children }) {
  return (
    <section className={cn('overflow-hidden rounded-xl border bg-surface shadow-sm transition-shadow hover:shadow-md', invalid ? 'border-danger' : 'border-line')}>
      <button
        type="button" onClick={onToggle} aria-expanded={open}
        className={cn('flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors', open ? 'bg-primary-50' : 'hover:bg-page')}
      >
        <span className="flex items-center gap-3">
          {step !== undefined && (
            <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white', complete ? 'bg-success' : 'bg-primary-600')}>
              {complete ? <FaCheck size={11} /> : step}
            </span>
          )}
          <span className="text-sm font-semibold text-ink">{title}</span>
        </span>
        <span className="flex items-center gap-3">
          {badge && (
            <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', complete ? 'bg-success/10 text-success' : 'bg-primary-100 text-primary-600')}>{badge}</span>
          )}
          <FaChevronDown size={12} className={cn('text-muted transition-transform duration-200', open && 'rotate-180')} />
        </span>
      </button>
      {open && <div className="border-t border-line px-4 py-5">{children}</div>}
    </section>
  )
}
