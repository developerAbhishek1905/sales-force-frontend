import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { designations } from '../hr.resources'

const columns = [
  { key: 'name', header: 'Designation Name' },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Designation Name', required: true, placeholder: 'e.g. Sales Manager', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'designations',
  sheetName: 'Designations',
  importRows: designations.importRows,
  columns: [
    { key: 'name', header: 'Designation Name', required: true, sample: 'Sales Manager', note: 'Required. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Designation() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(designations)
  return (
    <ListPage
      title="Designation" addLabel="Add Designation" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
