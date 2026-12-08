import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { categories } from '../product.resources'

const columns = [
  { key: 'ranking', header: 'Ranking', render: dash('ranking') },
  { key: 'name', header: 'Category Name' },
  IMAGE_COLUMN('image', 'Category Image'),
  { key: 'sapCode', header: 'SAP Code', render: dash('sapCode') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Category Name', required: true, placeholder: 'e.g. Switchgear', wide: true },
  { name: 'ranking', label: 'Ranking', type: 'number', placeholder: 'e.g. 1' },
  { name: 'sapCode', label: 'SAP Code' },
  { name: 'image', label: 'Category Image', type: 'image', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'categories',
  sheetName: 'Categories',
  importRows: categories.importRows,
  columns: [
    { key: 'name', header: 'Category Name', required: true, sample: 'Switchgear', note: 'Required. Must be unique.' },
    { key: 'ranking', header: 'Ranking', sample: '1', note: 'Optional. Whole number used to order categories.' },
    { key: 'sapCode', header: 'SAP Code', sample: 'CAT001', note: 'Optional.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function Categories() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(categories)
  return (
    <ListPage
      title="Category" addLabel="Add Category" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
