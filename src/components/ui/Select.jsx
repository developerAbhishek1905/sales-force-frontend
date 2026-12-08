import SearchSelect from './SearchSelect'

/**
 * Dropdown with search (a thin wrapper over SearchSelect for fixed lists).
 * options: array of strings or { value, label }.
 * Keeps the familiar API: `value` + `onChange(event)` where event.target.value is the new value.
 */
export default function Select({ options = [], placeholder = 'All', onChange, ...props }) {
  return <SearchSelect {...props} options={options} placeholder={placeholder} onChange={(value) => onChange?.({ target: { value } })} />
}
