import ListPage from '../../../components/common/ListPage'
import { toFormValues } from '../../../config/formDefaults'
import { CREATED_BY_COLUMN, CREATED_ON_COLUMN, FILES_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { employeeOptions } from '../../hrManagement/hr.resources'
import { cityOptions, expenseTypeOptions, expenses, upper } from '../account.resources'
import { money } from '../documentForm'

const APPROVALS = [{ value: 'PENDING', label: 'Pending' }, { value: 'APPROVED', label: 'Approved' }, { value: 'REJECTED', label: 'Rejected' }]

const columns = [
  { key: 'date', header: 'Date' },
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'expenseTypeName', header: 'Expense Type' },
  { key: 'cityName', header: 'City', render: dash('cityName') },
  { key: 'rate', header: 'Rate', render: dash('rate') },
  { key: 'claimAmount', header: 'Claim Amount', render: (r) => money(r.claimAmount) },
  { key: 'approveAmount', header: 'Approved Amount', render: (r) => (r.approveAmount == null ? '-' : money(r.approveAmount)) },
  { key: 'startKm', header: 'Start KM', render: dash('startKm') },
  { key: 'stopKm', header: 'End KM', render: dash('stopKm') },
  { key: 'totalKm', header: 'Total KM', render: dash('totalKm') },
  { key: 'checkerStatus', header: 'Checker Status' },
  { key: 'accountantStatus', header: 'Accountant Status' },
  { key: 'approveRejectByName', header: 'Approved / Rejected By', render: dash('approveRejectByName') },
  { key: 'reason', header: 'Reason', render: dash('reason') },
  { key: 'note', header: 'Note', render: dash('note') },
  FILES_COLUMN('attachments', 'Attachments'),
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('expenseTypeName', 'Expense Type'),
  selectFilter('checkerStatus', 'Checker Status'), selectFilter('accountantStatus', 'Accountant Status'),
  { name: 'from', type: 'date', label: 'From Date', field: 'date', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'date', op: 'lte' },
]

const num = { type: 'number', step: 'any' }
const isDaily = (values) => values.isDaily === true
const editing = (values, record) => Boolean(record)

// Everyone fills: employee, date, city, expense type, claim amount, note, attachments.
// A "daily" expense type (see the Daily switch on Expense Type) adds rate and KM, and the claim is worked out from them.
const fields = [
  { name: 'userId', label: 'Employee', type: 'search-select', remote: employeeOptions, required: true, placeholder: 'Search employee',
    initialOptions: (r) => (r ? [{ value: String(r.userId), label: r.userName }] : []) },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'cityId', label: 'City', type: 'search-select', remote: cityOptions, placeholder: 'Search city',
    initialOptions: (r) => (r?.cityId ? [{ value: String(r.cityId), label: r.cityName }] : []) },
  {
    name: 'expenseTypeId', label: 'Expense Type', type: 'select', remote: expenseTypeOptions, required: true, placeholder: 'Select expense type',
    // picking a type decides which fields follow; the rate comes from the type
    fill: (type) => (type?.isDaily
      ? { isDaily: true, rate: type.rate ?? '' }
      : { isDaily: false, rate: '', startKm: '', stopKm: '', totalKm: '' }),
  },
  { name: 'rate', label: 'Rate', type: 'readonly', format: (v) => (v === '' || v == null ? '-' : money(v)), showWhen: isDaily, hint: 'Per km, from the expense type' },
  { name: 'startKm', label: 'Start KM', ...num, showWhen: isDaily },
  { name: 'stopKm', label: 'End KM', ...num, showWhen: isDaily },
  { name: 'totalKm', label: 'Total KM', type: 'readonly', showWhen: isDaily, hint: 'End KM minus Start KM' },
  { name: 'claimAmount', label: 'Claim Amount', type: 'readonly', format: money, showWhen: isDaily, hint: 'Total KM x Rate' },
  { name: 'claimAmount', label: 'Claim Amount', ...num, initial: '0', showWhen: (v) => !isDaily(v) },
  { name: 'note', label: 'Note', type: 'textarea', wide: true },
  { name: 'attachments', label: 'Attachments', type: 'files', wide: true },

  { type: 'section', label: 'Approval', showWhen: editing },
  { name: 'checkerStatus', label: 'Checker Status', type: 'select', options: APPROVALS, initial: 'PENDING', showWhen: editing },
  { name: 'accountantStatus', label: 'Accountant Status', type: 'select', options: APPROVALS, initial: 'PENDING', showWhen: editing },
  { name: 'approveAmount', label: 'Approved Amount', ...num, showWhen: editing },
  { name: 'approveRejectById', label: 'Approved / Rejected By', type: 'search-select', remote: employeeOptions, placeholder: 'Search employee', showWhen: editing,
    initialOptions: (r) => (r?.approveRejectById ? [{ value: String(r.approveRejectById), label: r.approveRejectByName }] : []) },
  { name: 'reason', label: 'Reason', type: 'textarea', wide: true, showWhen: editing },
]

const excel = {
  fileName: 'expenses',
  sheetName: 'Expenses',
  importRows: expenses.importRows,
  columns: [
    { key: 'employeeCode', header: 'Employee Code', required: true, sample: 'EMP001', note: 'Required on import. Must match an existing employee.' },
    { key: 'userName', header: 'Employee', exportOnly: true },
    { key: 'expenseTypeName', header: 'Expense Type', required: true, sample: 'Fuel', note: 'Required. Must match an existing expense type.' },
    { key: 'date', header: 'Date', required: true, sample: '2026-11-10', note: 'Required. YYYY-MM-DD.' },
    { key: 'claimAmount', header: 'Claim Amount', sample: '500', note: 'Number.' },
    { key: 'rate', header: 'Rate', sample: '', note: 'Optional. Per km, for daily expenses.' },
    { key: 'startKm', header: 'Start KM', sample: '' },
    { key: 'stopKm', header: 'End KM', sample: '' },
    { key: 'totalKm', header: 'Total KM', exportOnly: true },
    { key: 'note', header: 'Note', sample: '' },
    { key: 'checkerStatus', header: 'Checker Status', sample: 'Pending', note: 'Optional. Pending, Approved or Rejected.' },
    { key: 'accountantStatus', header: 'Accountant Status', sample: 'Pending', note: 'Optional. Pending, Approved or Rejected.' },
    { key: 'approveAmount', header: 'Approved Amount', sample: '' },
    { key: 'reason', header: 'Reason', sample: '' },
    { key: 'cityName', header: 'City', exportOnly: true },
    { key: 'approveRejectByName', header: 'Approved / Rejected By', exportOnly: true },
    { key: 'createdBy', header: 'Created By', exportOnly: true },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
  prepareRow: (row) => ({ ...row, checkerStatus: upper(row.checkerStatus?.toString()), accountantStatus: upper(row.accountantStatus?.toString()) }),
}

const blank = (v) => v === '' || v === null || v === undefined
const derive = (values) => {
  if (!isDaily(values)) return {}
  const total = blank(values.startKm) || blank(values.stopKm) ? '' : Math.max(0, Math.round((Number(values.stopKm) - Number(values.startKm)) * 100) / 100)
  const claim = total === '' || blank(values.rate) ? values.claimAmount : Math.round(total * Number(values.rate) * 100) / 100
  return { totalKm: total, claimAmount: claim }
}

export default function Expense() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(expenses)
  return (
    <ListPage
      title="Expense" addLabel="Add Expense" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{
        fields, editable: true, onSubmit: save, derive, columns: 3, size: 'xl',
        toValues: (r) => toFormValues(r, (row) => ({
          checkerStatus: upper(row.checkerStatus), accountantStatus: upper(row.accountantStatus), isDaily: row.expenseTypeIsDaily, attachments: row.attachments ?? [],
        })),
      }}
    />
  )
}
