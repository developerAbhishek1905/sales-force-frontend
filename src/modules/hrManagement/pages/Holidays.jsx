import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, selectFilter,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { branchOptions, holidays } from '../hr.resources'

const columns = [
  { key: 'name', header: 'Holiday Name' },
  { key: 'holidayDate', header: 'Holiday Date' },
  { key: 'branchName', header: 'Branch', render: (r) => r.branchName || 'All branches' },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('branchName', 'Branch'),
  { name: 'from', type: 'date', label: 'From Date', field: 'holidayDate', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'holidayDate', op: 'lte' },
  STATUS_FILTER,
]

const fields = [
  { name: 'name', label: 'Holiday Name', required: true, placeholder: 'e.g. Diwali', wide: true },
  { name: 'holidayDate', label: 'Holiday Date', type: 'date', required: true },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, placeholder: 'All branches', hint: 'Leave empty if it applies to every branch' },
  STATUS_FIELD,
]

const excel = {
  fileName: 'holidays',
  sheetName: 'Holidays',
  importRows: holidays.importRows,
  columns: [
    { key: 'name', header: 'Holiday Name', required: true, sample: 'Diwali', note: 'Required.' },
    { key: 'holidayDate', header: 'Holiday Date', required: true, sample: '2026-11-08', note: 'Required. YYYY-MM-DD.' },
    { key: 'branchName', header: 'Branch', sample: '', note: 'Optional. Empty = all branches. Must match an existing branch.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Holidays() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(holidays)
  return (
    <ListPage
      title="Holiday" addLabel="Add Holiday" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
