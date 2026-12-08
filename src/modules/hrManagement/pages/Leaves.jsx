import ListPage from '../../../components/common/ListPage'
import { AUDIT_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import { CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { employeeOptions, leaves } from '../hr.resources'

const LEAVE_TYPES = ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Comp Off', 'Leave Without Pay']
const BALANCES = ['CL', 'SL', 'EL', 'Comp Off', 'None']
const APPROVALS = [{ value: 'PENDING', label: 'Pending' }, { value: 'APPROVED', label: 'Approved' }, { value: 'REJECTED', label: 'Rejected' }]

const columns = [
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'fromDate', header: 'From Date' },
  { key: 'toDate', header: 'To Date' },
  { key: 'type', header: 'Type', render: dash('type') },
  { key: 'balType', header: 'Balance Type', render: dash('balType') },
  { key: 'reason', header: 'Reason', render: dash('reason') },
  { key: 'leaveStatus', header: 'Leave Status' },
  STATUS_COLUMN, CREATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('type', 'Type'), selectFilter('leaveStatus', 'Leave Status'), STATUS_FILTER]

const fields = [
  { name: 'userId', label: 'Employee', type: 'search-select', remote: employeeOptions, required: true, placeholder: 'Search employee', wide: true,
    initialOptions: (r) => (r ? [{ value: String(r.userId), label: r.userName }] : []) },
  { name: 'fromDate', label: 'From Date', type: 'date', required: true },
  { name: 'toDate', label: 'To Date', type: 'date', required: true },
  { name: 'type', label: 'Type', type: 'select', options: LEAVE_TYPES, placeholder: 'Select type' },
  { name: 'balType', label: 'Balance Type', type: 'select', options: BALANCES, placeholder: 'Select balance' },
  { name: 'leaveStatus', label: 'Leave Status', type: 'select', options: APPROVALS, initial: 'PENDING' },
  { name: 'reason', label: 'Reason', type: 'textarea', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'leaves',
  sheetName: 'Leaves',
  importRows: leaves.importRows,
  columns: [
    { key: 'employeeCode', header: 'Employee Code', required: true, sample: 'EMP001', note: 'Required. Must match an existing employee.' },
    { key: 'userName', header: 'Employee', exportOnly: true },
    { key: 'fromDate', header: 'From Date', required: true, sample: '2026-11-10', note: 'Required. YYYY-MM-DD.' },
    { key: 'toDate', header: 'To Date', required: true, sample: '2026-11-12', note: 'Required. YYYY-MM-DD.' },
    { key: 'type', header: 'Type', sample: 'Casual Leave' },
    { key: 'balType', header: 'Balance Type', sample: 'CL' },
    { key: 'reason', header: 'Reason', sample: '' },
    { key: 'leaveStatus', header: 'Leave Status', sample: 'Pending', note: 'Optional. Pending, Approved or Rejected.' },
    STATUS_EXCEL,
    ...AUDIT_EXCEL,
  ],
  prepareRow: (row) => ({ ...row, leaveStatus: row.leaveStatus?.toString().toUpperCase() }),
}

export default function Leaves() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(leaves)
  return (
    <ListPage
      title="Leave" addLabel="Add Leave" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: (r) => toFormValues(r, (row) => ({ leaveStatus: row.leaveStatus.toUpperCase() })) }}
    />
  )
}
