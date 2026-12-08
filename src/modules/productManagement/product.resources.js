// API clients + dropdown sources for Product Management (module-level so identities stay stable).
import { createResource, mapApiRow } from '../../services/createResource'
import { branches } from '../hrManagement/hr.resources'

const BASE = '/product-management'

export const categories = createResource(`${BASE}/categories`)

export const subCategories = createResource(`${BASE}/sub-categories`, (row) => ({
  ...mapApiRow(row),
  categoryName: row.category?.name ?? '',
  serviceCategoryName: row.serviceCategory?.name ?? '',
}))

export const brands = createResource(`${BASE}/brands`)
export const units = createResource(`${BASE}/units`)

export const products = createResource(`${BASE}/products`, (row) => ({
  ...mapApiRow(row),
  categoryName: row.category?.name ?? '',
  subCategoryName: row.subCategory?.name ?? '',
  brandName: row.brand?.name ?? '',
  unitName: row.unit?.name ?? '',
  branchName: row.branch?.name ?? '',
}))

const withBranch = (row) => ({ ...mapApiRow(row), branchName: row.branch?.name ?? '' })
export const sapStocks = createResource(`${BASE}/sap-stocks`)
export const openingStocks = createResource(`${BASE}/opening-stocks`, withBranch)
export const branchOpeningQuantities = createResource(`${BASE}/branch-opening-quantities`, withBranch)
export const warehouses = createResource(`${BASE}/warehouses`)

// Small lookups owned by other modules (branches live in HR Management)
export const serviceCategories = createResource('/masters/service-categories')

// Pickers used by the forms: { resource, label(row) }
export const categoryOptions = { resource: categories, label: (r) => r.name }
export const subCategoryOptions = { resource: subCategories, label: (r) => r.name }
export const brandOptions = { resource: brands, label: (r) => r.name }
export const unitOptions = { resource: units, label: (r) => r.name }
export const branchOptions = { resource: branches, label: (r) => r.name }
export const serviceCategoryOptions = { resource: serviceCategories, label: (r) => r.name }
export const warehouseOptions = { resource: warehouses, label: (w) => `${w.warehouseName} (${w.warehouseCode})` }
