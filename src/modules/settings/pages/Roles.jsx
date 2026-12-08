import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { roles } from '../settings.resources'

const columns = [
  { key: 'name', header: 'Role Name' },
  { key: 'description', header: 'Description', render: dash('description') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Role Name', required: true, placeholder: 'e.g. Area Sales Manager', wide: true },
  { name: 'description', label: 'Description', type: 'textarea', placeholder: 'What this role is for (optional)', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'roles',
  sheetName: 'Roles',
  importRows: roles.importRows,
  columns: [
    { key: 'name', header: 'Role Name', required: true, sample: 'ASM', note: 'Required. Must be unique.' },
    { key: 'description', header: 'Description', sample: 'Area Sales Manager', note: 'Optional.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Roles() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(roles)
  return (
    <ListPage
      title="Role" addLabel="Add Role" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
