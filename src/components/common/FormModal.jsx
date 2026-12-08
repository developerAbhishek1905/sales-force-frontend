import { useState } from 'react'
import { FaPaperclip } from 'react-icons/fa6'
import { cn } from '../../utils/cn'
import { Accordion, Button, Modal } from '../ui'
import FieldControl from './FieldControl'

const ARRAY_TYPES = ['checkbox-group', 'search-multiselect', 'rows', 'files']
const GRID = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' }
const SPAN_ALL = { 2: 'sm:col-span-2', 3: 'sm:col-span-2 lg:col-span-3' }

const initialValue = (field, initialValues) =>
  initialValues[field.name] ?? field.initial ?? (ARRAY_TYPES.includes(field.type) ? [] : '')

/**
 * Generic add/edit form in a dialog, driven by a `fields` config (see FieldControl for types).
 * Extra field options: required, hint, wide (full row), initial (default value),
 * requiredWhenCreating + editHint (for passwords), initialOptions(record) (labels for remote multi-selects).
 * Pass `record` to edit an existing row (the caller also passes its values as `initialValues`).
 * A `{ type: 'section', label }` entry renders a heading.
 * `showWhen(values, record)` on a field: only show (and validate) it when that returns true.
 * A select's `fill(row)` can return extra values to set when an option is picked.
 * `derive(values)` returns extra values to set after every change (e.g. totals worked out from line items).
 * `transform(values)` can reshape the values (numbers, booleans...) before `onSubmit`.
 * `sidePanel` (with 3 columns): fields marked `side: true` (e.g. pictures / files) go into the 3rd column, apart from the rest by a vertical line.
 * `accordion`: each `section` becomes a collapsible block (first one open) with a "filled / total" count; blocks with errors open on Save.
 * `onSubmit` may throw an ApiError; its message / field details are shown in the form.
 */
export default function FormModal({
  title, fields: allFields, record, initialValues = {}, submitLabel = 'Save', columns = 2, size = 'md', sidePanel, accordion, transform, derive, onSubmit, onClose,
}) {
  // requiredWhenCreating: required on Add only (e.g. password - blank on Edit keeps the current one).
  const fields = allFields.map((f) => (f.requiredWhenCreating ? { ...f, required: !record, hint: record ? f.editHint : f.hint } : f))
  const inputs = fields.filter((f) => f.type !== 'section')
  const [values, setValues] = useState(() => Object.fromEntries(inputs.map((f) => [f.name, initialValue(f, initialValues)])))
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [closed, setClosed] = useState(null) // accordion: titles of collapsed blocks (null = decide on first render)

  const setValue = (name, value, patch) => {
    // A field that depends on this one (e.g. sub category on category) starts over.
    setValues((v) => {
      const next = {
        ...v, [name]: value, ...patch,
        ...Object.fromEntries(inputs.filter((f) => f.dependsOn === name).map((f) => [f.name, ''])),
      }
      return derive ? { ...next, ...derive(next) } : next
    })
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const isEmpty = (v) => (Array.isArray(v) ? v.length === 0 : !String(v ?? '').trim())
  const shown = fields.filter((f) => !f.showWhen || f.showWhen(values, record))
  const validate = () =>
    Object.fromEntries(shown.filter((f) => f.type !== 'section' && f.required && isEmpty(values[f.name])).map((f) => [f.name, `${f.label} is required`]))

  const submit = async (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (accordion && Object.keys(found).length) {
      const bad = groups.filter((g) => g.fields.some((f) => found[f.name])).map((g) => g.label)
      setClosed((c) => (c ?? defaultClosed).filter((l) => !bad.includes(l)))
    }
    if (Object.keys(found).length) return

    setSaving(true)
    setFormError(null)
    try {
      await onSubmit(transform ? transform(values) : values)
      onClose()
    } catch (error) {
      // Server-side validation errors: [{ path: ['name'], message }]
      const fieldErrors = Array.isArray(error.details)
        ? Object.fromEntries(error.details.filter((d) => d.path?.[0]).map((d) => [d.path[0], d.message]))
        : {}
      if (Object.keys(fieldErrors).length) setErrors(fieldErrors)
      else setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  const sideFields = sidePanel ? shown.filter((f) => f.side) : []
  const mainFields = sidePanel ? shown.filter((f) => !f.side) : shown
  // Accordion: split the main fields at each section heading.
  const groups = []
  for (const f of mainFields) {
    if (f.type === 'section') groups.push({ label: f.label, fields: [] })
    else if (groups.length) groups[groups.length - 1].fields.push(f)
    else groups.push({ label: null, fields: [f] })
  }
  const defaultClosed = groups.filter((g, i) => g.label && i > (groups[0]?.label ? 0 : 1)).map((g) => g.label)
  const closedNow = closed ?? defaultClosed
  const toggle = (label) => setClosed(closedNow.includes(label) ? closedNow.filter((l) => l !== label) : [...closedNow, label])
  const gridClass = sidePanel ? 'sm:grid-cols-2' : GRID[columns]
  const span = SPAN_ALL[sidePanel ? 2 : columns]
  const renderField = (f, first) =>
    f.type === 'section' ? (
      <h3 key={f.label} className={`${SPAN_ALL[sidePanel ? 2 : columns]} border-b border-line pb-1 pt-2 text-sm font-semibold text-primary-600 first:pt-0`}>{f.label}</h3>
    ) : (
      <div key={f.name} className={f.wide && !f.side ? SPAN_ALL[sidePanel ? 2 : columns] : undefined}>
        <FieldControl field={f} record={record} value={values[f.name]} values={values} error={errors[f.name]} onChange={(v, patch) => setValue(f.name, v, patch)} autoFocus={first} />
      </div>
    )

  return (
    <Modal title={title} onClose={onClose} size={size}>
      <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className={cn('flex-1 overflow-y-auto', accordion && 'bg-page', sidePanel && 'lg:grid lg:grid-cols-3')}>
          <div className={cn('grid content-start gap-4 px-6 py-5', sidePanel ? `sm:grid-cols-2 lg:col-span-2` : GRID[columns], sidePanel && 'lg:items-start')}>
            {accordion
              ? groups.map((g, gi) => {
                const step = groups[0]?.label ? gi + 1 : gi
                const body = <div className={`grid gap-4 ${gridClass}`}>{g.fields.map((f) => renderField(f, false))}</div>
                if (!g.label) return <div key="start" className={span}>{body}</div>
                const filled = g.fields.filter((f) => !isEmpty(values[f.name])).length
                return (
                  <div key={g.label} className={span}>
                    <Accordion
                      title={g.label} step={step} complete={filled === g.fields.length && g.fields.length > 0} badge={`${filled} / ${g.fields.length}`} open={!closedNow.includes(g.label)} onToggle={() => toggle(g.label)}
                      invalid={g.fields.some((f) => errors[f.name])}
                    >{body}</Accordion>
                  </div>
                )
              })
              : mainFields.map((f, i) => renderField(f, i === 0))}
            {formError && <p className={`rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger ${span}`}>{formError}</p>}
          </div>
          {sidePanel && (
            <aside className="flex flex-col gap-5 border-t border-line bg-surface px-6 py-5 lg:border-l lg:border-t-0">
              <h3 className="flex items-center gap-2 border-b border-line pb-2 text-sm font-semibold text-ink"><FaPaperclip size={13} className="text-primary-600" />Images &amp; Files</h3>
              {sideFields.map((f) => renderField(f))}
            </aside>
          )}
        </div>
        <div className="flex shrink-0 justify-end gap-2 rounded-b-xl border-t border-line bg-surface px-6 py-4">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : submitLabel}</Button>
        </div>
      </form>
    </Modal>
  )
}
