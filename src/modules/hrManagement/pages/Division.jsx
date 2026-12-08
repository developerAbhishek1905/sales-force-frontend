import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { divisions } from '../hr.resources'

const columns = [
  { key: 'name', header: 'Division Name' },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Division Name', required: true, placeholder: 'e.g. Electrical', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'divisions',
  sheetName: 'Divisions',
  importRows: divisions.importRows,
  columns: [
    { key: 'name', header: 'Division Name', required: true, sample: 'Electrical', note: 'Required. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Division() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(divisions)
  return (
    <ListPage
      title="Division" addLabel="Add Division" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
