import ListPage from '../../../components/common/ListPage'
import { AUDIT_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, selectFilter, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { countryOptions, states } from '../address.resources'

const dash = (key) => (row) => row[key] || '-'
const columns = [
  { key: 'name', header: 'State' },
  { key: 'countryName', header: 'Country' },
  { key: 'gstCode', header: 'GST Code', render: dash('gstCode') },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('countryName', 'Country'), STATUS_FILTER]

// State name and country are mandatory; the GST code is optional.
const fields = [
  { name: 'name', label: 'State Name', required: true, placeholder: 'e.g. Punjab', wide: true },
  { name: 'countryId', label: 'Country', type: 'select', remote: countryOptions, required: true, placeholder: 'Select country' },
  { name: 'gstCode', label: 'GST Code', placeholder: 'e.g. 03', maxLength: 2, hint: '2-digit GST state code (optional)' },
]

const excel = {
  fileName: 'states',
  sheetName: 'States',
  importRows: states.importRows,
  columns: [
    { key: 'name', header: 'State Name', required: true, sample: 'Punjab', note: 'Required. Must be unique within the country.' },
    { key: 'countryName', header: 'Country', required: true, sample: 'India', note: 'Required. Must match a country that already exists.' },
    { key: 'gstCode', header: 'GST Code', sample: '03', note: 'Optional. 2 digits, e.g. 03.' },
    STATUS_EXCEL,
    ...AUDIT_EXCEL,
  ],
  // Excel turns 03 into the number 3: put the zero back.
  prepareRow: (row) => ({ ...row, gstCode: /^\d$/.test(row.gstCode ?? '') ? `0${row.gstCode}` : row.gstCode }),
}

export default function State() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(states)

  return (
    <ListPage
      title="State"
      addLabel="Add State"
      columns={columns}
      filters={filters}
      rows={rows}
      loading={loading}
      error={error}
      onRetry={reload}
      excel={{ ...excel, onImported: refresh }}
      onToggleStatus={toggleStatus}
      onDelete={remove}
      form={{ fields, editable: true, onSubmit: save }}
    />
  )
}
