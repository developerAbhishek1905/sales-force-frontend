import ListPage from '../../../components/common/ListPage'
import { AUDIT_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, selectFilter, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { districts, stateOptions } from '../address.resources'

const dash = (key) => (row) => row[key] || '-'
const columns = [
  { key: 'name', header: 'District' },
  { key: 'stateName', header: 'State' },
  { key: 'countryName', header: 'Country' },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('countryName', 'Country'), selectFilter('stateName', 'State'), STATUS_FILTER]

const fields = [
  { name: 'name', label: 'District Name', required: true, placeholder: 'e.g. Ludhiana', wide: true },
  { name: 'stateId', label: 'State', type: 'select', remote: stateOptions, required: true, placeholder: 'Select state', wide: true },
]

const excel = {
  fileName: 'districts',
  sheetName: 'Districts',
  importRows: districts.importRows,
  columns: [
    { key: 'name', header: 'District Name', required: true, sample: 'Ludhiana', note: 'Required. Must be unique within the state.' },
    { key: 'stateName', header: 'State', required: true, sample: 'Punjab', note: 'Required. Must match a state that already exists.' },
    { key: 'countryName', header: 'Country', importOnly: true, sample: 'India', note: 'Optional. Only needed when two countries have a state with the same name.' },
    STATUS_EXCEL,
    { key: 'countryName', header: 'Country', exportOnly: true },
    ...AUDIT_EXCEL,
  ],
}

export default function District() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(districts)

  return (
    <ListPage
      title="District"
      addLabel="Add District"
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
