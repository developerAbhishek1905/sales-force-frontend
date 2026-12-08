import ListPage from '../../../components/common/ListPage'
import { CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { estimates } from '../account.resources'
import { documentForm, money } from '../documentForm'

const STATUSES = [
  { value: 'DRAFT', label: 'Draft' }, { value: 'SENT', label: 'Sent' }, { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'DECLINED', label: 'Declined' }, { value: 'INVOICED', label: 'Invoiced' },
]
const amount = (key) => (r) => money(r[key])

const columns = [
  { key: 'estimateNo', header: 'Estimate No', render: dash('estimateNo') },
  { key: 'customerName', header: 'Customer' },
  { key: 'estimateDate', header: 'Estimate Date' },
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
  { key: 'status', header: 'Status' },
  { key: 'invoiceNo', header: 'Invoice', render: dash('invoiceNo') },
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('customerName', 'Customer'), selectFilter('status', 'Status'),
  { name: 'from', type: 'date', label: 'From Date', field: 'estimateDate', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'estimateDate', op: 'lte' },
]

// Export only: items are entered in the form, so there is no Excel import for estimates.
const excel = {
  fileName: 'estimates',
  sheetName: 'Estimates',
  columns: [
    ['estimateNo', 'Estimate No'], ['customerName', 'Customer'], ['estimateDate', 'Estimate Date'], ['dueDate', 'Due Date'], ['orderNo', 'Order No'],
    ['placeOfSupply', 'Place of Supply'], ['paymentTermName', 'Payment Term'], ['userName', 'Sales Person'], ['subTotal', 'Sub Total'],
    ['discountAmount', 'Discount'], ['tdsAmount', 'TDS'], ['adjustment', 'Adjustment'], ['grandTotal', 'Grand Total'], ['status', 'Status'],
    ['invoiceNo', 'Invoice'], ['createdBy', 'Created By'], ['createdOn', 'Created On'],
  ].map(([key, header]) => ({ key, header })),
}

export default function Estimate() {
  const { rows, loading, error, reload, save, remove } = useResourceList(estimates)
  return (
    <ListPage
      title="Estimate" addLabel="Add Estimate" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel} onDelete={remove}
      form={documentForm({ kind: 'estimate', statuses: STATUSES, save })}
    />
  )
}
