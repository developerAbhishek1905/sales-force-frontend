import { useEffect, useRef, useState } from 'react'
import { FaTableColumns } from 'react-icons/fa6'
import { Button } from '../ui'

/** "Columns" dropdown: tick the columns you want to see in the table. */
export default function ColumnPicker({ columns, isVisible, onToggle, onReset, canHide }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const onDown = (e) => rootRef.current && !rootRef.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <div ref={rootRef} className="relative">
      <Button variant="secondary" size="sm" icon={FaTableColumns} onClick={() => setOpen((o) => !o)} aria-expanded={open}>Columns</Button>
      {open && (
        <div role="menu" className="absolute right-0 z-20 mt-2 w-64 rounded-lg border border-line bg-surface p-2 shadow-lg">
          <ul className="max-h-72 overflow-y-auto">
            {columns.map((c) => {
              const checked = isVisible(c.key)
              return (
                <li key={c.key}>
                  <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm text-ink hover:bg-page">
                    <input type="checkbox" checked={checked} disabled={checked && !canHide} onChange={() => onToggle(c.key)} className="h-4 w-4 accent-primary-600" />
                    {c.header}
                  </label>
                </li>
              )
            })}
          </ul>
          <div className="mt-1 flex items-center justify-between border-t border-line px-2 pt-2 text-xs">
            <span className="text-muted">At least one column stays on</span>
            <button type="button" onClick={onReset} className="font-medium text-primary-600 hover:underline">Show all</button>
          </div>
        </div>
      )}
    </div>
  )
}
