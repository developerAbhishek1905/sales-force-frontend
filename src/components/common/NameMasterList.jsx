import ListPage from './ListPage'
import { STATUS_EXCEL } from '../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN } from '../../config/listDefaults'
import useResourceList from '../../hooks/useResourceList'

/**
 * A small list that only has a name and Active / Inactive (e.g. Class, Allowance Type, Payroll).
 * Props: title ("Class"), resource (module-level createResource), fileName ("expense-classes"), sample ("Travel").
 */
export default function NameMasterList({ title, resource, fileName, sample = '' }) {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(resource)
  const columns = [{ key: 'name', header: `${title} Name` }, STATUS_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN]
  const fields = [{ name: 'name', label: `${title} Name`, required: true, placeholder: sample && `e.g. ${sample}`, wide: true }, STATUS_FIELD]
  const excel = {
    fileName,
    sheetName: title,
    importRows: resource.importRows,
    onImported: refresh,
    columns: [
      { key: 'name', header: `${title} Name`, required: true, sample, note: 'Required. Must be unique.' },
      STATUS_EXCEL,
      { key: 'createdOn', header: 'Created On', exportOnly: true },
    ],
  }
  return (
    <ListPage
      title={title} addLabel={`Add ${title}`} columns={columns} filters={[SEARCH_FILTER, STATUS_FILTER]}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel} columnsKey={`master-${fileName}`}
      onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
