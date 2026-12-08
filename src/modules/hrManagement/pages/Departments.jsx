import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { departments } from '../hr.resources'

const columns = [
  { key: 'name', header: 'Department Name' },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Department Name', required: true, placeholder: 'e.g. Sales', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'departments',
  sheetName: 'Departments',
  importRows: departments.importRows,
  columns: [
    { key: 'name', header: 'Department Name', required: true, sample: 'Sales', note: 'Required. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Departments() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(departments)
  return (
    <ListPage
      title="Department" addLabel="Add Department" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
