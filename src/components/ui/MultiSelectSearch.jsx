import { useEffect, useRef, useState } from 'react'
import { FaCheck, FaXmark } from 'react-icons/fa6'
import { cn } from '../../utils/cn'
import DropdownPanel from './DropdownPanel'

/**
 * Search-as-you-type multi select for long lists (e.g. thousands of cities).
 * `loadOptions(query)` returns [{ value, label }]; `value` is an array of selected values.
 */
export default function MultiSelectSearch({ label, required, error, hint, value, onChange, loadOptions, initialOptions, placeholder = 'Search and select...' }) {
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const panelRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [labels, setLabels] = useState(() => Object.fromEntries((initialOptions ?? []).map((o) => [o.value, o.label]))) // value -> label, so chips keep their text

  // debounced search whenever the dropdown is open
  useEffect(() => {
    if (!open) return
    let alive = true
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const options = await loadOptions(query)
        if (alive) setResults(options)
      } catch {
        if (alive) setResults([])
      } finally {
        if (alive) setLoading(false)
      }
    }, 250)
    return () => { alive = false; clearTimeout(timer) }
  }, [open, query, loadOptions])

  // close when clicking outside
  useEffect(() => {
    const onDown = (e) => !rootRef.current?.contains(e.target) && !panelRef.current?.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const toggle = (option) => {
    setLabels((l) => ({ ...l, [option.value]: option.label }))
    onChange(value.includes(option.value) ? value.filter((v) => v !== option.value) : [...value, option.value])
  }

  return (
    <div ref={rootRef} className="text-sm">
      {label && (
        <span className="mb-1 block font-medium text-ink">
          {label}{required && <span className="ml-0.5 text-danger">*</span>}
        </span>
      )}

      {value.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {value.map((v) => (
            <span key={v} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
              {labels[v] ?? v}
              <button type="button" onClick={() => onChange(value.filter((x) => x !== v))} aria-label="Remove" className="hover:text-danger">
                <FaXmark size={10} />
              </button>
            </span>
          ))}
          <button type="button" onClick={() => onChange([])} className="text-xs text-muted underline">Clear all</button>
        </div>
      )}

      <input
        ref={inputRef}
        value={query}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        className={cn('w-full rounded-lg border bg-surface px-3 py-2 text-ink outline-none focus:ring-2',
          error ? 'border-danger focus:ring-danger/20' : 'border-field focus:border-primary-500 focus:ring-primary-100')}
      />

      {open && (
        <DropdownPanel anchorRef={inputRef} panelRef={panelRef} maxHeight={224}>
          <ul>
            {loading && <li className="px-3 py-2 text-muted">Loading...</li>}
            {!loading && results.length === 0 && <li className="px-3 py-2 text-muted">No results</li>}
            {!loading && results.map((o) => {
              const selected = value.includes(o.value)
              return (
                <li key={o.value}>
                  <button type="button" onClick={() => toggle(o)}
                    className={cn('flex w-full items-center justify-between px-3 py-2 text-left', selected ? 'bg-primary-600 font-semibold text-white' : 'hover:bg-primary-50')}>
                    {o.label}
                    {selected && <FaCheck size={12} />}
                  </button>
                </li>
              )
            })}
          </ul>
        </DropdownPanel>
      )}

      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}
