import ListPage from '../../../components/common/ListPage'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, FILES_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { employeeOptions } from '../../hrManagement/hr.resources'
import { customerOptions, payments, upper } from '../account.resources'
import { money } from '../documentForm'

const MODES = ['Cash', 'Cheque', 'NEFT', 'RTGS', 'UPI', 'Online']
const TYPES = ['Advance', 'Against Invoice', 'On Account']
const STATUSES = [{ value: 'PENDING', label: 'Pending' }, { value: 'CLEARED', label: 'Cleared' }, { value: 'BOUNCED', label: 'Bounced' }, { value: 'CANCELLED', label: 'Cancelled' }]

const columns = [
  { key: 'paymentDate', header: 'Payment Date' },
  { key: 'customerLabel', header: 'Customer', render: dash('customerLabel') },
  { key: 'userName', header: 'Collected By', render: dash('userName') },
  { key: 'paymentMode', header: 'Mode', render: dash('paymentMode') },
  { key: 'paymentType', header: 'Type', render: dash('paymentType') },
  { key: 'bankName', header: 'Bank', render: dash('bankName') },
  { key: 'referenceNo', header: 'Reference No', render: dash('referenceNo') },
  { key: 'amount', header: 'Amount', render: (r) => money(r.amount) },
  { key: 'invoiceNos', header: 'Invoices', render: dash('invoiceNos') },
  { key: 'paymentStatus', header: 'Payment Status' },
  { key: 'description', header: 'Description', render: dash('description') },
  FILES_COLUMN('filePath', 'File'),
  { key: 'response', header: 'Response', render: dash('response') },
  STATUS_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('customerLabel', 'Customer'), selectFilter('paymentMode', 'Mode'), selectFilter('paymentStatus', 'Payment Status'),
  { name: 'from', type: 'date', label: 'From Date', field: 'paymentDate', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'paymentDate', op: 'lte' },
  STATUS_FILTER,
]

const fields = [
  { type: 'section', label: 'Payment' },
  { name: 'paymentDate', label: 'Payment Date', type: 'date', required: true },
  { name: 'customerId', label: 'Customer', type: 'select', remote: customerOptions, placeholder: 'Select customer' },
  { name: 'customerName', label: 'Customer Name', hint: 'Use when the customer is not in the list' },
  { name: 'userId', label: 'Collected By', type: 'search-select', remote: employeeOptions, placeholder: 'Search employee',
    initialOptions: (r) => (r?.userId ? [{ value: String(r.userId), label: r.userName }] : []) },
  { name: 'paymentMode', label: 'Payment Mode', type: 'select', options: MODES, placeholder: 'Select mode' },
  { name: 'paymentType', label: 'Payment Type', type: 'select', options: TYPES, placeholder: 'Select type' },
  { name: 'bankName', label: 'Bank Name' },
  { name: 'referenceNo', label: 'Reference No' },
  { name: 'amount', label: 'Amount', type: 'number', step: 'any', initial: '0' },
  { name: 'paymentStatus', label: 'Payment Status', type: 'select', options: STATUSES, initial: 'PENDING' },
  { name: 'response', label: 'Response' },
  { name: 'description', label: 'Description', type: 'textarea', wide: true },
  { name: 'filePath', label: 'Receipt / File', type: 'file', wide: true },
  STATUS_FIELD,

  { type: 'section', label: 'Invoices settled' },
  {
    name: 'details', label: 'Invoices', type: 'rows', wide: true, addLabel: 'Add invoice', newRow: { amount: 0 },
    columns: [
      { name: 'invoiceNo', label: 'Invoice No', width: 160 },
      { name: 'salesId', label: 'Sales ID', type: 'number', width: 110 },
      { name: 'amount', label: 'Amount', type: 'number', width: 130 },
    ],
  },
]

// Export only: invoice lines are entered in the form.
const excel = {
  fileName: 'payments',
  sheetName: 'Payments',
  columns: [
    ['paymentDate', 'Payment Date'], ['customerLabel', 'Customer'], ['userName', 'Collected By'], ['paymentMode', 'Mode'], ['paymentType', 'Type'],
    ['bankName', 'Bank'], ['referenceNo', 'Reference No'], ['amount', 'Amount'], ['invoiceNos', 'Invoices'], ['paymentStatus', 'Payment Status'],
    ['description', 'Description'], ['response', 'Response'], ['status', 'Status'], ['createdOn', 'Created On'],
  ].map(([key, header]) => ({ key, header })),
}

export default function Payments() {
  const { rows, loading, error, reload, save, toggleStatus, remove } = useResourceList(payments)
  return (
    <ListPage
      title="Payment" addLabel="Add Payment" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel}
      onToggleStatus={toggleStatus} onDelete={remove}
      form={{
        fields, editable: true, columns: 3, size: 'xl', onSubmit: save,
        transform: (v) => ({ ...v, details: v.details.filter((d) => d.invoiceNo || Number(d.amount) > 0).map(({ invoiceNo, salesId, amount }) => ({ invoiceNo, salesId, amount })) }),
        toValues: (r) => toFormValues(r, (row) => ({
          paymentStatus: upper(row.paymentStatus),
          details: (row.details ?? []).map((d) => ({ invoiceNo: d.invoiceNo ?? '', salesId: d.salesId ?? '', amount: d.amount })),
        })),
      }}
    />
  )
}
