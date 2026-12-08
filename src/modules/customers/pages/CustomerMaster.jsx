import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { customers } from '../../account/account.resources'

// Minimal for now: name + status. The rest of the customer details come with the full Customers module.
const columns = [{ key: 'name', header: 'Customer Name' }, STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN]
const fields = [{ name: 'name', label: 'Customer Name', required: true, wide: true }, STATUS_FIELD]
const excel = {
  fileName: 'customers',
  sheetName: 'Customers',
  importRows: customers.importRows,
  columns: [
    { key: 'name', header: 'Customer Name', required: true, sample: 'ABC Traders', note: 'Required. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function CustomerMaster() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(customers)
  return (
    <ListPage
      title="Customer" addLabel="Add Customer" columns={columns} filters={[SEARCH_FILTER, STATUS_FILTER]}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
