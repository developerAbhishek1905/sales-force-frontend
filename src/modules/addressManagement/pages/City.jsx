import ListPage from '../../../components/common/ListPage'
import { AUDIT_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, selectFilter, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { cities, districtOptions } from '../address.resources'

const dash = (key) => (row) => row[key] || '-'
const columns = [
  { key: 'name', header: 'City' },
  { key: 'districtName', header: 'District' },
  { key: 'stateName', header: 'State' },
  { key: 'countryName', header: 'Country' },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('stateName', 'State'), selectFilter('districtName', 'District'), STATUS_FILTER]

const districtLabel = (row) => (row?.districtId ? [{ value: String(row.districtId), label: `${row.districtName} (${row.stateName})` }] : [])
const fields = [
  { name: 'name', label: 'City Name', required: true, placeholder: 'e.g. Ludhiana', wide: true },
  { name: 'districtId', label: 'District', type: 'search-select', remote: districtOptions, initialOptions: districtLabel, required: true, placeholder: 'Search district...', wide: true },
]

const excel = {
  fileName: 'cities',
  sheetName: 'Cities',
  importRows: cities.importRows,
  columns: [
    { key: 'name', header: 'City Name', required: true, sample: 'Ludhiana', note: 'Required. Must be unique within the district.' },
    { key: 'districtName', header: 'District', required: true, sample: 'Ludhiana', note: 'Required. Must match a district that already exists.' },
    { key: 'stateName', header: 'State', importOnly: true, sample: 'Punjab', note: 'Optional. Only needed when two states have a district with the same name.' },
    STATUS_EXCEL,
    { key: 'stateName', header: 'State', exportOnly: true },
    { key: 'countryName', header: 'Country', exportOnly: true },
    ...AUDIT_EXCEL,
  ],
}

export default function City() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(cities)

  return (
    <ListPage
      title="City"
      addLabel="Add City"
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
