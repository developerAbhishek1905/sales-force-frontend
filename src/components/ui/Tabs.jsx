import { cn } from '../../utils/cn'

/** Row of tabs. items: [{ key, label }]; the parent owns the selected `value`. */
export default function Tabs({ items, value, onChange }) {
  return (
    <div role="tablist" className="mb-4 flex flex-wrap gap-1 border-b border-line">
      {items.map((item) => (
        <button
          key={item.key} type="button" role="tab" aria-selected={value === item.key} onClick={() => onChange(item.key)}
          className={cn('-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors',
            value === item.key ? 'border-primary-600 text-primary-600' : 'border-transparent text-muted hover:text-ink')}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
