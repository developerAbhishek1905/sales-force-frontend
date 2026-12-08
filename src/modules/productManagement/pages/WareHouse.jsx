import ListPage from '../../../components/common/ListPage'
import { CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { warehouses } from '../product.resources'

const columns = [
  { key: 'warehouseCode', header: 'Warehouse Code' },
  { key: 'warehouseName', header: 'Warehouse Name' },
  CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]

const fields = [
  { name: 'warehouseCode', label: 'Warehouse Code', required: true, placeholder: 'e.g. WH01' },
  { name: 'warehouseName', label: 'Warehouse Name', required: true, placeholder: 'e.g. Main Warehouse' },
]

const excel = {
  fileName: 'warehouses',
  sheetName: 'Warehouses',
  importRows: warehouses.importRows,
  columns: [
    { key: 'warehouseCode', header: 'Warehouse Code', required: true, sample: 'WH01', note: 'Required. Must be unique.' },
    { key: 'warehouseName', header: 'Warehouse Name', required: true, sample: 'Main Warehouse', note: 'Required.' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
    { key: 'updatedOn', header: 'Updated On', exportOnly: true },
  ],
}

export default function WareHouse() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(warehouses)
  return (
    <ListPage
      title="Ware House" addLabel="Add Ware House" columns={columns} filters={[SEARCH_FILTER]}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save }}
    />
  )
}
