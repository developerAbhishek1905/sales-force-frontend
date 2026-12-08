import { cn } from '../../utils/cn'

/**
 * Checkbox group (multiple = true, value is an array) or radio group (value is a string).
 * options: array of strings or { value, label }.
 */
export default function ChoiceGroup({ label, required, error, hint, options, value, onChange, multiple = false, name }) {
  const items = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  const isChecked = (v) => (multiple ? value.includes(v) : value === v)
  const toggle = (v) => onChange(multiple ? (value.includes(v) ? value.filter((x) => x !== v) : [...value, v]) : v)

  return (
    <fieldset>
      {label && (
        <legend className="mb-1 text-sm font-medium text-ink">
          {label}{required && <span className="ml-0.5 text-danger">*</span>}
        </legend>
      )}
      <div className="flex flex-wrap gap-x-5 gap-y-2 py-1">
        {items.map((o) => (
          <label key={o.value} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              checked={isChecked(o.value)}
              onChange={() => toggle(o.value)}
              className={cn('h-4 w-4 accent-primary-600')}
            />
            {o.label}
          </label>
        ))}
      </div>
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      {error && <p className="text-xs text-danger">{error}</p>}
    </fieldset>
  )
}
