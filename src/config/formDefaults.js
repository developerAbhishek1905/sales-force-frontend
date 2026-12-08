// Form pieces shared by the pages that have an Active / Inactive switch.
export const STATUS_FIELD = {
  name: 'status', label: 'Status', type: 'radio', initial: 'ACTIVE',
  options: [{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }],
}

/**
 * Editing: turns a table row back into form values. Ids become strings (what selects use),
 * status goes back to the API spelling, and `extra` can fix page-specific fields.
 */
export const toFormValues = (row, extra) => {
  const values = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, k.endsWith('Id') && v != null ? String(v) : v]))
  return { ...values, status: row.status?.toUpperCase(), ...extra?.(row) }
}
