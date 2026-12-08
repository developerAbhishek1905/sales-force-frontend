import ListPage from '../../../components/common/ListPage'
import { toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { branchOptions, openingStocks } from '../product.resources'

const columns = [
  { key: 'itemCode', header: 'Item Code' },
  { key: 'itemDescription', header: 'Item Description', render: dash('itemDescription') },
  { key: 'itemGroup', header: 'Item Group', render: dash('itemGroup') },
  { key: 'warehouseName', header: 'Ware House Name', render: dash('warehouseName') },
  { key: 'branchName', header: 'Branch', render: dash('branchName') },
  { key: 'openingStock', header: 'Opening Stocks' },
  { key: 'openOrderQty', header: 'Open Order Qty' },
  CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('branchName', 'Branch'), selectFilter('itemGroup', 'Item Group')]

const fields = [
  { name: 'itemCode', label: 'Item Code', required: true },
  { name: 'itemDescription', label: 'Item Description' },
  { name: 'itemGroup', label: 'Item Group' },
  { name: 'warehouseName', label: 'Ware House Name' },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, placeholder: 'Select branch' },
  { name: 'openingStock', label: 'Opening Stocks', type: 'number', step: 'any', initial: '0' },
  { name: 'openOrderQty', label: 'Open Order Qty', type: 'number', step: 'any', initial: '0' },
]

const excel = {
  fileName: 'opening-stock',
  sheetName: 'Opening Stock',
  importRows: openingStocks.importRows,
  columns: [
    { key: 'itemCode', header: 'Item Code', required: true, sample: 'P-1001', note: 'Required.' },
    { key: 'itemDescription', header: 'Item Description', sample: 'MCB 16A' },
    { key: 'itemGroup', header: 'Item Group', sample: 'Switchgear' },
    { key: 'warehouseName', header: 'Ware House Name', sample: 'Main Warehouse' },
    { key: 'branchName', header: 'Branch', sample: 'West', note: 'Optional. Must match an existing branch.' },
    { key: 'openingStock', header: 'Opening Stocks', sample: '100', note: 'Optional. Number (default 0).' },
    { key: 'openOrderQty', header: 'Open Order Qty', sample: '10', note: 'Optional. Number (default 0).' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
    { key: 'updatedOn', header: 'Updated On', exportOnly: true },
  ],
}

const toValues = (r) => toFormValues(r, (row) => ({ openingStock: String(row.openingStock ?? 0), openOrderQty: String(row.openOrderQty ?? 0) }))

export default function OpeningStock() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(openingStocks)
  return (
    <ListPage
      title="Opening Stock" addLabel="Add Opening Stock" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues }}
    />
  )
}
