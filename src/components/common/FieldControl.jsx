import { useCallback } from 'react'
import { ChoiceGroup, Field, FilesUpload, ImageUpload, Input, MultiSelectSearch, SearchSelect, Select } from '../ui'
import RowsField from './RowsField'
import useRemoteOptions from '../../hooks/useRemoteOptions'

/**
 * Renders one form field from its config. Field types:
 *  text | email | tel | password | number | date   -> <Input>
 *  select            options: [...]  or  remote: { resource, label }
 *  checkbox-group    multiple choice, value is an array
 *  radio             single choice from options
 *  textarea          multi-line text
 *  rows              table of repeated rows (field.columns, see RowsField), value is an array of objects
 *  readonly          shows a value worked out by the form (field.format(value) optional)
 *  select + fill(row) -> patch: picking an option can also set other fields (e.g. rate from the chosen expense type)
 *  files             several files at once - pictures or documents (value is an array of stored paths)
 *  file              one file, picture or document (value is its stored path)
 *  image             picture upload (value is the stored path)
 *  select + dependsOn: 'otherField' + filterKey: 'otherFieldId'  -> options narrowed by another field's value
 *  search-select     one choice from a long list, searched as you type (remote: { resource, label })
 *  search-multiselect  same, but many choices
 */
export default function FieldControl({ field, record, value, values, error, onChange, autoFocus }) {
  const { type = 'text', name, label, required, hint, placeholder, maxLength, options, remote, step } = field
  const parentValue = field.dependsOn ? values?.[field.dependsOn] : undefined
  const remoteOptions = useRemoteOptions(
    type === 'select' ? remote : undefined,
    field.excludeSelf ? record?.id : undefined,
    field.dependsOn && parentValue ? { [field.filterKey]: parentValue } : undefined,
  )

  const loadOptions = useCallback(
    async (query) => {
      const { rows } = await remote.resource.list({ search: query, pageSize: 20 })
      return rows.map((r) => ({ value: String(r.id), label: remote.label(r) }))
    },
    [remote],
  )

  const common = { label, required, error, hint }

  switch (type) {
    case 'select':
      return (
        <Select {...common} options={remote ? remoteOptions : options} placeholder={placeholder ?? 'Select'} value={value}
          onChange={(e) => {
            const picked = remoteOptions.find((o) => o.value === e.target.value)
            onChange(e.target.value, field.fill ? field.fill(picked?.raw) : undefined)
          }} />
      )
    case 'rows':
      return <RowsField {...common} field={field} value={value} onChange={onChange} />
    case 'readonly':
      return <Input {...common} readOnly tabIndex={-1} value={field.format ? field.format(value) : (value ?? '')} className="bg-page" />
    case 'files':
      return <FilesUpload {...common} value={value} onChange={onChange} max={field.max} />
    case 'file':
      return <FilesUpload {...common} value={value ? [value] : []} onChange={(list) => onChange(list[0] ?? '')} hint={field.hint} single />
    case 'image':
      return <ImageUpload {...common} value={value} onChange={onChange} />
    case 'textarea':
      return (
        <Field {...common}>
          <textarea rows={field.rows ?? 3} placeholder={placeholder} maxLength={maxLength} value={value} onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-lg border border-field bg-surface px-3 py-2 text-ink outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" />
        </Field>
      )
    case 'checkbox-group':
      return <ChoiceGroup {...common} multiple options={options} value={value} onChange={onChange} />
    case 'radio':
      return <ChoiceGroup {...common} name={name} options={options} value={value} onChange={onChange} />
    case 'search-select':
      return <SearchSelect {...common} value={value} onChange={onChange} loadOptions={loadOptions} initialOptions={field.initialOptions?.(record)} placeholder={placeholder} />
    case 'search-multiselect':
      return <MultiSelectSearch {...common} value={value} onChange={onChange} loadOptions={loadOptions} initialOptions={field.initialOptions?.(record)} placeholder={placeholder} />
    default:
      return <Input {...common} type={type} step={step} placeholder={placeholder} maxLength={maxLength} inputMode={field.inputMode} autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} />
  }
}
