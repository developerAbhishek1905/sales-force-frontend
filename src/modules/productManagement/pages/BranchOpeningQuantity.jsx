import ListPage from '../../../components/common/ListPage'
import { toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { branchOpeningQuantities, branchOptions } from '../product.resources'

const columns = [
  { key: 'itemCode', header: 'Item Code' },
  { key: 'itemDescription', header: 'Item Description', render: dash('itemDescription') },
  { key: 'itemGroup', header: 'Item Group', render: dash('itemGroup') },
  { key: 'branchName', header: 'Branch' },
  { key: 'qtyMonth', header: 'Qty Month', render: dash('qtyMonth') },
  { key: 'openOrderQty', header: 'Open Order Qty' },
  CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('branchName', 'Branch'), selectFilter('qtyMonth', 'Qty Month')]

const fields = [
  { name: 'itemCode', label: 'Item Code', required: true },
  { name: 'itemDescription', label: 'Item Description' },
  { name: 'itemGroup', label: 'Item Group' },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, required: true, placeholder: 'Select branch' },
  { name: 'qtyMonth', label: 'Qty Month', type: 'month' },
  { name: 'openOrderQty', label: 'Open Order Qty', type: 'number', step: 'any', initial: '0' },
]

const excel = {
  fileName: 'branch-opening-quantity',
  sheetName: 'Branch Opening Quantity',
  importRows: branchOpeningQuantities.importRows,
  columns: [
    { key: 'itemCode', header: 'Item Code', required: true, sample: 'P-1001', note: 'Required.' },
    { key: 'itemDescription', header: 'Item Description', sample: 'MCB 16A' },
    { key: 'itemGroup', header: 'Item Group', sample: 'Switchgear' },
    { key: 'branchName', header: 'Branch', required: true, sample: 'West', note: 'Required. Must match an existing branch.' },
    { key: 'qtyMonth', header: 'Qty Month', sample: '2026-11', note: 'Optional. Year-month, like 2026-11.' },
    { key: 'openOrderQty', header: 'Open Order Qty', sample: '10', note: 'Optional. Number (default 0).' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
    { key: 'updatedOn', header: 'Updated On', exportOnly: true },
  ],
}

const toValues = (r) => toFormValues(r, (row) => ({ openOrderQty: String(row.openOrderQty ?? 0) }))

export default function BranchOpeningQuantity() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(branchOpeningQuantities)
  return (
    <ListPage
      title="Branch Opening Quantity" addLabel="Add Opening Quantity" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues }}
    />
  )
}
