import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { brands } from '../product.resources'

const columns = [
  { key: 'name', header: 'Brand Name' },
  IMAGE_COLUMN('image', 'Brand Image'),
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Brand Name', required: true, placeholder: 'e.g. Havells', wide: true },
  { name: 'image', label: 'Brand Image', type: 'image', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'brands',
  sheetName: 'Brands',
  importRows: brands.importRows,
  columns: [
    { key: 'name', header: 'Brand Name', required: true, sample: 'Havells', note: 'Required. Must be unique.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Brand() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(brands)
  return (
    <ListPage
      title="Brand" addLabel="Add Brand" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
