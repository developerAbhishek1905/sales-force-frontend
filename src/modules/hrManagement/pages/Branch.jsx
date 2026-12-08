import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash, selectFilter,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { warehouseOptions } from '../../productManagement/product.resources'
import { branches } from '../hr.resources'

const columns = [
  { key: 'name', header: 'Branch Name' },
  { key: 'code', header: 'Branch Code', render: dash('code') },
  { key: 'warehouseName', header: 'Warehouse', render: dash('warehouseName') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('warehouseName', 'Warehouse'), STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Branch Name', required: true, placeholder: 'e.g. West', wide: true },
  { name: 'code', label: 'Branch Code', placeholder: 'e.g. WST' },
  { name: 'warehouseId', label: 'Warehouse', type: 'select', remote: warehouseOptions, placeholder: 'Select warehouse' },
  STATUS_FIELD,
]

const excel = {
  fileName: 'branches',
  sheetName: 'Branches',
  importRows: branches.importRows,
  columns: [
    { key: 'name', header: 'Branch Name', required: true, sample: 'West', note: 'Required. Must be unique.' },
    { key: 'code', header: 'Branch Code', sample: 'WST', note: 'Optional. Must be unique.' },
    { key: 'warehouseName', header: 'Warehouse', sample: 'Main Warehouse', note: 'Optional. Must match an existing warehouse name.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Branch() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(branches)
  return (
    <ListPage
      title="Branch" addLabel="Add Branch" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
