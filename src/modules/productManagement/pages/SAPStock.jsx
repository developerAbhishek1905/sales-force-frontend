import ListPage from '../../../components/common/ListPage'
import { CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { sapStocks } from '../product.resources'

const columns = [
  { key: 'productSapCode', header: 'Product SAP Code' },
  { key: 'productDescription', header: 'Product Description', render: dash('productDescription') },
  { key: 'productCategorySapCode', header: 'Category SAP Code', render: dash('productCategorySapCode') },
  { key: 'productCategoryName', header: 'Category Name', render: dash('productCategoryName') },
  { key: 'warehouseCode', header: 'Warehouse Code', render: dash('warehouseCode') },
  { key: 'warehouseName', header: 'Warehouse Name', render: dash('warehouseName') },
  { key: 'instockQty', header: 'In Stock Qty' },
  { key: 'value', header: 'Value' },
  { key: 'itmRemarks', header: 'Item Remarks', render: dash('itmRemarks') },
  CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('warehouseName', 'Warehouse'), selectFilter('productCategoryName', 'Category')]

const fields = [
  { name: 'productSapCode', label: 'Product SAP Code', required: true },
  { name: 'productDescription', label: 'Product Description' },
  { name: 'productCategorySapCode', label: 'Category SAP Code' },
  { name: 'productCategoryName', label: 'Category Name' },
  { name: 'warehouseCode', label: 'Warehouse Code' },
  { name: 'warehouseName', label: 'Warehouse Name' },
  { name: 'instockQty', label: 'In Stock Qty', type: 'number', step: 'any', initial: '0' },
  { name: 'value', label: 'Value', type: 'number', step: 'any', initial: '0' },
  { name: 'itmRemarks', label: 'Item Remarks', type: 'textarea', wide: true },
]

const excel = {
  fileName: 'sap-stock',
  sheetName: 'SAP Stock',
  importRows: sapStocks.importRows,
  columns: [
    { key: 'productSapCode', header: 'Product SAP Code', required: true, sample: 'P-1001', note: 'Required.' },
    { key: 'productDescription', header: 'Product Description', sample: 'MCB 16A' },
    { key: 'productCategorySapCode', header: 'Category SAP Code', sample: 'CAT001' },
    { key: 'productCategoryName', header: 'Category Name', sample: 'Switchgear' },
    { key: 'warehouseCode', header: 'Warehouse Code', sample: 'WH01' },
    { key: 'warehouseName', header: 'Warehouse Name', sample: 'Main Warehouse' },
    { key: 'instockQty', header: 'In Stock Qty', sample: '100', note: 'Optional. Number (default 0).' },
    { key: 'value', header: 'Value', sample: '25000', note: 'Optional. Number (default 0).' },
    { key: 'itmRemarks', header: 'Item Remarks', sample: '' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
    { key: 'updatedOn', header: 'Updated On', exportOnly: true },
  ],
}

export default function SAPStock() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(sapStocks)
  return (
    <ListPage
      title="SAP Stock" addLabel="Add SAP Stock" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: (r) => ({ ...r, instockQty: String(r.instockQty ?? 0), value: String(r.value ?? 0) }) }}
    />
  )
}
