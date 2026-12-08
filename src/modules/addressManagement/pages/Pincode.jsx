import ListPage from '../../../components/common/ListPage'
import { AUDIT_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, selectFilter, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { cityOptions, pincodes } from '../address.resources'

const dash = (key) => (row) => row[key] || '-'
const columns = [
  { key: 'pincode', header: 'Pincode' },
  { key: 'cityName', header: 'City' },
  { key: 'districtName', header: 'District' },
  { key: 'stateName', header: 'State' },
  { key: 'countryName', header: 'Country' },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('stateName', 'State'), selectFilter('cityName', 'City'), STATUS_FILTER]

const cityLabel = (row) => (row?.cityId ? [{ value: String(row.cityId), label: `${row.cityName} (${row.districtName}, ${row.stateName})` }] : [])
const fields = [
  { name: 'pincode', label: 'Pincode', required: true, placeholder: 'e.g. 141001', maxLength: 6, inputMode: 'numeric', wide: true },
  { name: 'cityId', label: 'City', type: 'search-select', remote: cityOptions, initialOptions: cityLabel, required: true, placeholder: 'Search city...', wide: true },
]

const excel = {
  fileName: 'pincodes',
  sheetName: 'Pincodes',
  importRows: pincodes.importRows,
  columns: [
    { key: 'pincode', header: 'Pincode', required: true, sample: '141001', note: 'Required. 6 digits (format the column as Text so Excel keeps the digits as typed).' },
    { key: 'cityName', header: 'City', required: true, sample: 'Ludhiana', note: 'Required. Must match a city that already exists.' },
    { key: 'districtName', header: 'District', importOnly: true, sample: 'Ludhiana', note: 'Optional. Only needed when two districts have a city with the same name.' },
    STATUS_EXCEL,
    { key: 'districtName', header: 'District', exportOnly: true },
    { key: 'stateName', header: 'State', exportOnly: true },
    { key: 'countryName', header: 'Country', exportOnly: true },
    ...AUDIT_EXCEL,
  ],
}

export default function Pincode() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(pincodes)

  return (
    <ListPage
      title="Pincode"
      addLabel="Add Pincode"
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
