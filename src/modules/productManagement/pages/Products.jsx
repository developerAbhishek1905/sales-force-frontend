import ListPage from '../../../components/common/ListPage'
import { AUDIT_UPDATE_EXCEL, STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_BY_COLUMN, CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_BY_COLUMN, UPDATED_ON_COLUMN, dash, selectFilter,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { branchOptions, brandOptions, categoryOptions, products, subCategoryOptions, unitOptions } from '../product.resources'

const columns = [
  { key: 'ranking', header: 'Ranking', render: dash('ranking') },
  { key: 'name', header: 'Product Name' },
  { key: 'productCode', header: 'Product Code', render: dash('productCode') },
  { key: 'displayName', header: 'Display Name', render: dash('displayName') },
  IMAGE_COLUMN('image', 'Product Image'),
  { key: 'categoryName', header: 'Category', render: dash('categoryName') },
  { key: 'subCategoryName', header: 'Sub Category', render: dash('subCategoryName') },
  { key: 'brandName', header: 'Brand', render: dash('brandName') },
  { key: 'unitName', header: 'Unit', render: dash('unitName') },
  { key: 'branchName', header: 'Branch', render: dash('branchName') },
  { key: 'newGroup', header: 'New Group', render: dash('newGroup') },
  { key: 'subGroup', header: 'Sub Group', render: dash('subGroup') },
  { key: 'expiryInterval', header: 'Expiry Interval', render: (r) => (r.expiryInterval ? `${r.expiryInterval} ${r.expiryIntervalPeriod ?? ''}`.trim() : '-') },
  { key: 'hsnSac', header: 'HSN / SAC', render: (r) => (r.hsnSac ? `${r.hsnSac} ${r.hsnSacNo ?? ''}`.trim() : '-') },
  { key: 'partNo', header: 'Part No', render: dash('partNo') },
  { key: 'productNo', header: 'Product No', render: dash('productNo') },
  { key: 'modelNo', header: 'Model No', render: dash('modelNo') },
  { key: 'phase', header: 'Phase', render: dash('phase') },
  { key: 'sucDel', header: 'Suc Del', render: dash('sucDel') },
  { key: 'sapCode', header: 'SAP Code', render: dash('sapCode') },
  { key: 'specification', header: 'Specification', render: dash('specification') },
  { key: 'description', header: 'Description', render: dash('description') },
  STATUS_COLUMN, CREATED_BY_COLUMN, UPDATED_BY_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('categoryName', 'Category'), selectFilter('subCategoryName', 'Sub Category'),
  selectFilter('brandName', 'Brand'), selectFilter('branchName', 'Branch'), STATUS_FILTER,
]

// Only the product name is mandatory.
const fields = [
  { type: 'section', label: 'Basic details' },
  { name: 'name', label: 'Product Name', required: true, wide: true },
  { name: 'productCode', label: 'Product Code' },
  { name: 'displayName', label: 'Display Name' },
  { name: 'ranking', label: 'Ranking', type: 'number' },
  { name: 'categoryId', label: 'Category', type: 'select', remote: categoryOptions, placeholder: 'Select category' },
  { name: 'subCategoryId', label: 'Sub Category', type: 'select', remote: subCategoryOptions, dependsOn: 'categoryId', filterKey: 'categoryId', placeholder: 'Select sub category', hint: 'Shows the sub categories of the chosen category' },
  { name: 'brandId', label: 'Brand', type: 'select', remote: brandOptions, placeholder: 'Select brand' },
  { name: 'unitId', label: 'Unit', type: 'select', remote: unitOptions, placeholder: 'Select unit' },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, placeholder: 'Select branch' },
  { name: 'newGroup', label: 'New Group' },
  { name: 'subGroup', label: 'Sub Group' },
  { name: 'sapCode', label: 'SAP Code' },

  { type: 'section', label: 'Tax & expiry' },
  { name: 'hsnSac', label: 'HSN / SAC', type: 'select', options: ['HSN', 'SAC'], placeholder: 'Select' },
  { name: 'hsnSacNo', label: 'HSN / SAC No' },
  { name: 'expiryInterval', label: 'Expiry Interval', type: 'number', placeholder: 'e.g. 12' },
  { name: 'expiryIntervalPeriod', label: 'Expiry Interval Period', type: 'select', options: ['DAYS', 'MONTHS', 'YEARS'], placeholder: 'Select period' },

  { type: 'section', label: 'Technical details' },
  { name: 'partNo', label: 'Part No' },
  { name: 'productNo', label: 'Product No' },
  { name: 'modelNo', label: 'Model No' },
  { name: 'phase', label: 'Phase' },
  { name: 'sucDel', label: 'Suc Del' },
  { name: 'specification', label: 'Specification', type: 'textarea', wide: true },
  { name: 'description', label: 'Description', type: 'textarea', wide: true },

  { type: 'section', label: 'Image & status' },
  { name: 'image', label: 'Product Image', type: 'image' },
  STATUS_FIELD,
]

const text = (key, header, sample, note = 'Optional.') => ({ key, header, sample, note })
const excel = {
  fileName: 'products',
  sheetName: 'Products',
  importRows: products.importRows,
  columns: [
    { key: 'name', header: 'Product Name', required: true, sample: 'MCB 16A', note: 'Required.' },
    text('productCode', 'Product Code', 'P-1001', 'Optional. Must be unique.'),
    text('displayName', 'Display Name', 'MCB 16A Single Pole'),
    text('ranking', 'Ranking', '1', 'Optional. Whole number.'),
    text('categoryName', 'Category', 'Switchgear', 'Optional. Must match an existing category.'),
    text('subCategoryName', 'Sub Category', 'MCB', 'Optional. Must match a sub category (of the category above, if given).'),
    text('brandName', 'Brand', 'Havells', 'Optional. Must match an existing brand.'),
    text('unitName', 'Unit', 'Pieces', 'Optional. Must match an existing unit.'),
    text('branchName', 'Branch', 'West', 'Optional. Must match an existing branch.'),
    text('newGroup', 'New Group', ''),
    text('subGroup', 'Sub Group', ''),
    text('sapCode', 'SAP Code', ''),
    text('hsnSac', 'HSN / SAC', 'HSN', 'Optional. HSN or SAC.'),
    text('hsnSacNo', 'HSN / SAC No', '8536'),
    text('expiryInterval', 'Expiry Interval', '12', 'Optional. Whole number.'),
    text('expiryIntervalPeriod', 'Expiry Interval Period', 'Months', 'Optional. Days, Months or Years.'),
    text('partNo', 'Part No', ''),
    text('productNo', 'Product No', ''),
    text('modelNo', 'Model No', ''),
    text('phase', 'Phase', ''),
    text('sucDel', 'Suc Del', ''),
    text('specification', 'Specification', ''),
    text('description', 'Description', ''),
    STATUS_EXCEL,
    ...AUDIT_UPDATE_EXCEL,
  ],
  // Excel text like "Months" / "hsn" -> the values the API expects.
  prepareRow: (row) => ({
    ...row,
    hsnSac: row.hsnSac?.toString().toUpperCase(),
    expiryIntervalPeriod: row.expiryIntervalPeriod?.toString().toUpperCase(),
  }),
}

export default function Products() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(products)
  return (
    <ListPage
      title="Product" addLabel="Add Product" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues, columns: 3, size: 'xl' }}
    />
  )
}
