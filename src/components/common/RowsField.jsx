import { useEffect, useState } from 'react'
import { FaPlus, FaTrashCan } from 'react-icons/fa6'
import { Button, IconButton, Select } from '../ui'

const cell = 'w-full rounded-md border border-field bg-surface px-2 py-1.5 text-sm text-ink outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100'

/**
 * A table of repeated rows inside a form (invoice items, payment lines...). The value is an array of objects.
 * field.columns: [{ name, label, type: 'text' | 'number' | 'select' | 'readonly', width, step, format,
 *                   options: [...]  or  remote: { resource, label(row), fill?(row) -> patch for the other cells } }]
 * field.newRow: the cells of a freshly added row.   field.addLabel: text of the add button.
 */
export default function RowsField({ label, required, error, hint, field, value, onChange }) {
  const { columns, newRow = {}, addLabel = 'Add row' } = field
  const [lists, setLists] = useState({}) // column name -> rows of its remote resource

  useEffect(() => {
    let alive = true
    columns.filter((c) => c.remote).forEach((c) => {
      c.remote.resource.list().then(({ rows }) => alive && setLists((l) => ({ ...l, [c.name]: rows }))).catch(() => {})
    })
    return () => { alive = false }
  }, [columns])

  const update = (index, patch) => onChange(value.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  const remove = (index) => onChange(value.filter((_, i) => i !== index))

  const optionsOf = (c) => (c.remote ? (lists[c.name] ?? []).map((r) => ({ value: String(r.id), label: c.remote.label(r) })) : c.options)

  const pick = (index, c, picked) => {
    const raw = c.remote?.fill && picked ? (lists[c.name] ?? []).find((r) => String(r.id) === String(picked)) : null
    update(index, { [c.name]: picked, ...(raw ? c.remote.fill(raw) : {}) })
  }

  return (
    <div className="text-sm">
      {label && <span className="mb-1 block font-medium text-ink">{label}{required && <span className="ml-0.5 text-danger">*</span>}</span>}
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-page text-xs uppercase text-muted">
            <tr>
              {columns.map((c) => <th key={c.name} className="px-2 py-2 font-medium" style={{ minWidth: c.width ?? 110 }}>{c.label}</th>)}
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {value.length === 0 && (
              <tr><td colSpan={columns.length + 1} className="px-3 py-4 text-center text-muted">Nothing added yet</td></tr>
            )}
            {value.map((row, i) => (
              <tr key={i} className="border-t border-line align-top">
                {columns.map((c) => (
                  <td key={c.name} className="px-2 py-1.5">
                    {c.type === 'select' ? (
                      <Select options={optionsOf(c)} placeholder={c.placeholder ?? 'Select'} value={row[c.name] ?? ''} onChange={(e) => pick(i, c, e.target.value)} />
                    ) : c.type === 'readonly' ? (
                      <span className="block px-2 py-1.5 text-ink">{c.format ? c.format(row[c.name]) : (row[c.name] ?? '')}</span>
                    ) : (
                      <input
                        type={c.type === 'number' ? 'number' : 'text'} step={c.step ?? (c.type === 'number' ? 'any' : undefined)} min={c.type === 'number' ? 0 : undefined}
                        value={row[c.name] ?? ''} onChange={(e) => update(i, { [c.name]: e.target.value })} className={cell}
                      />
                    )}
                  </td>
                ))}
                <td className="px-1 py-1.5"><IconButton icon={FaTrashCan} label="Remove row" tone="danger" onClick={() => remove(i)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button type="button" variant="secondary" size="sm" icon={FaPlus} className="mt-2" onClick={() => onChange([...value, { ...newRow }])}>{addLabel}</Button>
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </div>
  )
}
