import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { units } from '../product.resources'

const columns = [
  { key: 'name', header: 'Unit Name' },
  { key: 'code', header: 'Unit Code', render: dash('code') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Unit Name', required: true, placeholder: 'e.g. Pieces' },
  { name: 'code', label: 'Unit Code', placeholder: 'e.g. PCS' },
  STATUS_FIELD,
]

const excel = {
  fileName: 'units',
  sheetName: 'Units',
  importRows: units.importRows,
  columns: [
    { key: 'name', header: 'Unit Name', required: true, sample: 'Pieces', note: 'Required. Must be unique.' },
    { key: 'code', header: 'Unit Code', sample: 'PCS', note: 'Optional. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Units() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(units)
  return (
    <ListPage
      title="Unit" addLabel="Add Unit" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
