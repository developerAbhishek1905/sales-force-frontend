import ListPage from '../../../components/common/ListPage'
import { CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { invoices } from '../account.resources'
import { documentForm, money } from '../documentForm'

const STATUSES = [
  { value: 'DRAFT', label: 'Draft' }, { value: 'SENT', label: 'Sent' }, { value: 'PARTIALLY_PAID', label: 'Partially Paid' },
  { value: 'PAID', label: 'Paid' }, { value: 'OVERDUE', label: 'Overdue' }, { value: 'CANCELLED', label: 'Cancelled' },
]
const amount = (key) => (r) => money(r[key])

const columns = [
  { key: 'invoiceNo', header: 'Invoice No', render: dash('invoiceNo') },
  { key: 'customerName', header: 'Customer' },
  { key: 'invoiceDate', header: 'Invoice Date' },
  { key: 'dueDate', header: 'Due Date', render: dash('dueDate') },
  { key: 'orderNo', header: 'Order No', render: dash('orderNo') },
  { key: 'placeOfSupply', header: 'Place of Supply', render: dash('placeOfSupply') },
  { key: 'paymentTermName', header: 'Payment Term', render: dash('paymentTermName') },
  { key: 'userName', header: 'Sales Person', render: dash('userName') },
  { key: 'subTotal', header: 'Sub Total', render: amount('subTotal') },
  { key: 'discountAmount', header: 'Discount', render: amount('discountAmount') },
  { key: 'tdsAmount', header: 'TDS', render: amount('tdsAmount') },
  { key: 'adjustment', header: 'Adjustment', render: amount('adjustment') },
  { key: 'grandTotal', header: 'Grand Total', render: amount('grandTotal') },
  { key: 'paidAmount', header: 'Paid', render: amount('paidAmount') },
  { key: 'balance', header: 'Balance', render: (r) => money(r.grandTotal - r.paidAmount), sortValue: (r) => r.grandTotal - r.paidAmount },
  { key: 'status', header: 'Status' },
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('customerName', 'Customer'), selectFilter('status', 'Status'),
  { name: 'from', type: 'date', label: 'From Date', field: 'invoiceDate', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'invoiceDate', op: 'lte' },
]

// Export only: items are entered in the form, so there is no Excel import for invoices.
const excel = {
  fileName: 'invoices',
  sheetName: 'Invoices',
  columns: [
    ['invoiceNo', 'Invoice No'], ['customerName', 'Customer'], ['invoiceDate', 'Invoice Date'], ['dueDate', 'Due Date'], ['orderNo', 'Order No'],
    ['placeOfSupply', 'Place of Supply'], ['paymentTermName', 'Payment Term'], ['userName', 'Sales Person'], ['subTotal', 'Sub Total'],
    ['discountAmount', 'Discount'], ['tdsAmount', 'TDS'], ['adjustment', 'Adjustment'], ['grandTotal', 'Grand Total'], ['paidAmount', 'Paid'],
    ['status', 'Status'], ['createdBy', 'Created By'], ['createdOn', 'Created On'],
  ].map(([key, header]) => ({ key, header })),
}

export default function Invoice() {
  const { rows, loading, error, reload, save, remove } = useResourceList(invoices)
  return (
    <ListPage
      title="Invoice" addLabel="Add Invoice" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel} onDelete={remove}
      form={documentForm({ kind: 'invoice', statuses: STATUSES, save })}
    />
  )
}
