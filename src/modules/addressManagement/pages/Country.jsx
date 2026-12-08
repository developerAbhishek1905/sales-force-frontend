import ListPage from '../../../components/common/ListPage'
import { CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { countries } from '../address.resources'

const dash = (key) => (row) => row[key] ?? '-'
const columns = [
  { key: 'name', header: 'Country' },
  { key: 'code', header: 'Country Code', render: dash('code') },
  { key: 'phoneCode', header: 'Phone Code', render: dash('phoneCode') },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]

// Only the country name is mandatory. "Created By" is filled in by the server from the signed-in user.
const fields = [
  { name: 'name', label: 'Country Name', required: true, placeholder: 'e.g. India', wide: true },
  { name: 'code', label: 'Country Code', placeholder: 'e.g. IN', maxLength: 3 },
  { name: 'phoneCode', label: 'Phone Code', placeholder: 'e.g. +91' },
]

// Excel: columns of the import template / export file.
const excel = {
  fileName: 'countries',
  sheetName: 'Countries',
  importRows: countries.importRows,
  columns: [
    { key: 'name', header: 'Country Name', required: true, sample: 'India', note: 'Required. Must be unique.' },
    { key: 'code', header: 'Country Code', sample: 'IN', note: 'Optional. Up to 3 letters. Must be unique.' },
    { key: 'phoneCode', header: 'Phone Code', sample: '+91', note: 'Optional.' },
    { key: 'status', header: 'Status', sample: 'Active', note: 'Optional. Active, Inactive or Pending (default Active).' },
    { key: 'createdBy', header: 'Created By', exportOnly: true },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

export default function Country() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(countries)

  return (
    <ListPage
      title="Country"
      addLabel="Add Country"
      columns={columns}
      filters={[SEARCH_FILTER, STATUS_FILTER]}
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
