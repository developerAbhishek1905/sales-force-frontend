import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash, selectFilter,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { categoryOptions, serviceCategoryOptions, subCategories } from '../product.resources'

const columns = [
  { key: 'ranking', header: 'Ranking', render: dash('ranking') },
  { key: 'name', header: 'Sub Category Name' },
  { key: 'categoryName', header: 'Category' },
  { key: 'serviceCategoryName', header: 'Service Category', render: dash('serviceCategoryName') },
  IMAGE_COLUMN('image', 'Sub Category Image'),
  { key: 'sapCode', header: 'SAP Code', render: dash('sapCode') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('categoryName', 'Category'), STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Sub Category Name', required: true, placeholder: 'e.g. MCB', wide: true },
  { name: 'categoryId', label: 'Category', type: 'select', remote: categoryOptions, required: true, placeholder: 'Select category' },
  { name: 'serviceCategoryId', label: 'Service Category', type: 'select', remote: serviceCategoryOptions, placeholder: 'Select service category' },
  { name: 'ranking', label: 'Ranking', type: 'number' },
  { name: 'sapCode', label: 'SAP Code' },
  { name: 'image', label: 'Sub Category Image', type: 'image', wide: true },
  STATUS_FIELD,
]

const excel = {
  fileName: 'sub-categories',
  sheetName: 'Sub Categories',
  importRows: subCategories.importRows,
  columns: [
    { key: 'name', header: 'Sub Category Name', required: true, sample: 'MCB', note: 'Required. Must be unique within the category.' },
    { key: 'categoryName', header: 'Category', required: true, sample: 'Switchgear', note: 'Required. Must match an existing category.' },
    { key: 'serviceCategoryName', header: 'Service Category', sample: '', note: 'Optional. Must match an existing service category.' },
    { key: 'ranking', header: 'Ranking', sample: '1', note: 'Optional. Whole number.' },
    { key: 'sapCode', header: 'SAP Code', sample: 'SUB001', note: 'Optional.' },
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
}

export default function SubCategory() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(subCategories)
  return (
    <ListPage
      title="Sub Category" addLabel="Add Sub Category" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues }}
    />
  )
}
