import { useEffect, useMemo, useRef, useState } from 'react'
import { FaCheck, FaChevronDown, FaXmark } from 'react-icons/fa6'
import { cn } from '../../utils/cn'
import DropdownPanel from './DropdownPanel'

const toOption = (o) => (typeof o === 'string' ? { value: o, label: o } : o)

/**
 * Dropdown you can search by typing. The one select used across the app.
 *   options        short fixed list: strings or { value, label }  -> filtered instantly
 *   loadOptions(q) long / remote list -> called (debounced) as the user types, returns [{ value, label }]
 *   value          selected value (string or number); onChange(value as string)
 *   initialOptions label of an already-selected value for remote lists (edit forms)
 *   searchable=false  no typing (very short lists), clearable=false  no clear button, compact  small size
 */
export default function SearchSelect({
  label, required, error, hint, value, onChange, options, loadOptions, initialOptions,
  placeholder = 'Search and select...', searchable = true, clearable = true, compact = false, disabled = false,
}) {
  const anchorRef = useRef(null)
  const panelRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [remote, setRemote] = useState([])
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(0)
  const [labels, setLabels] = useState(() => Object.fromEntries((initialOptions ?? []).map((o) => [String(o.value), o.label])))

  const current = value === '' || value === null || value === undefined ? '' : String(value)
  const fixed = useMemo(() => options?.map(toOption), [options])

  // Fixed list: filter locally. Remote list: ask the loader, debounced.
  useEffect(() => {
    if (!open || !loadOptions) return undefined
    let alive = true
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const found = await loadOptions(query)
        if (alive) setRemote(found)
      } catch {
        if (alive) setRemote([])
      } finally {
        if (alive) setLoading(false)
      }
    }, 250)
    return () => { alive = false; clearTimeout(timer) }
  }, [open, query, loadOptions])

  const selectedLabel = fixed?.find((o) => String(o.value) === current)?.label ?? labels[current] ?? ''

  const results = useMemo(() => {
    if (!loadOptions) {
      const q = query.trim().toLowerCase()
      return q ? fixed.filter((o) => String(o.label).toLowerCase().includes(q)) : fixed
    }
    // Remote list: always show the current choice at the top, even if it is not among the first results.
    const missing = current && !query.trim() && !remote.some((o) => String(o.value) === current)
    return missing && selectedLabel ? [{ value: current, label: selectedLabel }, ...remote] : remote
  }, [loadOptions, remote, fixed, query, current, selectedLabel])

  // On open (and on each new search) start on the selected option, so it is highlighted and in view.
  useEffect(() => {
    const index = results.findIndex((o) => String(o.value) === current)
    setActive(index >= 0 && !query ? index : 0)
  }, [query, open, results, current])

  useEffect(() => {
    if (open) panelRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, active, results])

  // Close on a click anywhere outside the field and its floating list.
  useEffect(() => {
    const onDown = (e) => {
      if (anchorRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return
      setOpen(false)
      setQuery('')
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const close = () => { setOpen(false); setQuery('') }
  const choose = (option) => {
    setLabels((l) => ({ ...l, [option.value]: option.label }))
    onChange(String(option.value))
    close()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) { e.stopPropagation(); close() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((i) => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && open && results[active]) { e.preventDefault(); choose(results[active]) }
  }

  const showClear = clearable && current && !disabled
  return (
    <div className={cn('text-sm', compact && 'w-32')}>
      {label && (
        <span className="mb-1 block font-medium text-ink">
          {label}{required && <span className="ml-0.5 text-danger">*</span>}
        </span>
      )}
      <div ref={anchorRef} className="relative">
        <input
          value={open ? query : selectedLabel}
          readOnly={!searchable}
          disabled={disabled}
          placeholder={open && selectedLabel ? selectedLabel : placeholder}
          role="combobox" aria-expanded={open} aria-autocomplete="list"
          onClick={() => !disabled && setOpen(true)}
          onFocus={() => !disabled && setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onKeyDown={onKeyDown}
          className={cn('w-full rounded-lg border bg-surface text-ink outline-none focus:ring-2 disabled:opacity-60',
            compact ? 'py-1 pl-2 pr-7' : 'py-2 pl-3 pr-14', !searchable && 'cursor-pointer',
            error ? 'border-danger focus:ring-danger/20' : 'border-field focus:border-primary-500 focus:ring-primary-100')}
        />
        <span className={cn('absolute top-1/2 flex -translate-y-1/2 items-center gap-2 text-muted', compact ? 'right-2' : 'right-3')}>
          {showClear && (
            <button type="button" aria-label="Clear" onMouseDown={(e) => e.preventDefault()} onClick={() => onChange('')} className="hover:text-danger">
              <FaXmark size={12} />
            </button>
          )}
          <FaChevronDown size={11} className="pointer-events-none" />
        </span>
      </div>

      {open && (
        <DropdownPanel anchorRef={anchorRef} panelRef={panelRef}>
          <ul role="listbox">
            {loading && <li className="px-3 py-2 text-muted">Loading...</li>}
            {!loading && results.length === 0 && <li className="px-3 py-2 text-muted">No results</li>}
            {!loading && results.map((o, i) => (
              <li key={o.value} role="option" aria-selected={String(o.value) === current}>
                <button type="button" data-active={i === active} onClick={() => choose(o)} onMouseEnter={() => setActive(i)}
                  className={cn('flex w-full items-center justify-between gap-2 px-3 py-2 text-left',
                    String(o.value) === current ? 'bg-primary-600 font-semibold text-white' : i === active && 'bg-primary-50')}>
                  {o.label}
                  {String(o.value) === current && <FaCheck size={12} className="shrink-0" />}
                </button>
              </li>
            ))}
          </ul>
        </DropdownPanel>
      )}

      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}
