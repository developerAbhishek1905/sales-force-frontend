// API clients + dropdown sources for Account (module-level so identities stay stable).
import { createResource, mapApiRow, toTitleCase } from '../../services/createResource'
import { cities } from '../addressManagement/address.resources'
import { products } from '../productManagement/product.resources'

const BASE = '/account'
const day = (v) => v?.slice(0, 10) ?? ''
const fullName = (u) => (u ? `${u.firstName} ${u.lastName}`.trim() : '')
const upper = (v) => v?.toUpperCase().replace(/ /g, '_')
const label = (v) => (v ? v.split('_').map(toTitleCase).join(' ') : '')

export const customers = createResource('/customers/customers')
export const paymentTerms = createResource(`${BASE}/payment-terms`)
export const expenseClasses = createResource(`${BASE}/expense-classes`)
export const allowanceTypes = createResource(`${BASE}/allowance-types`)
export const payrolls = createResource(`${BASE}/payrolls`)
export const expenseTypes = createResource(`${BASE}/expense-types`, (row) => ({
  ...mapApiRow(row),
  className: row.expenseClass?.name ?? '',
  allowanceTypeName: row.allowanceType?.name ?? '',
  payrollName: row.payroll?.name ?? '',
}))

export const expenses = createResource(`${BASE}/expenses`, (row) => ({
  ...mapApiRow(row),
  expenseTypeName: row.expenseType?.name ?? '',
  expenseTypeIsDaily: Boolean(row.expenseType?.isDaily),
  userName: fullName(row.user),
  employeeCode: row.user?.employeeCode ?? '',
  approveRejectByName: fullName(row.approveRejectBy),
  cityName: row.city?.name ?? '',
  date: day(row.date),
  checkerStatus: label(row.checkerStatus),
  accountantStatus: label(row.accountantStatus),
}))

export const expenseLogs = createResource(`${BASE}/expense-logs`, (row) => ({
  ...mapApiRow(row),
  logDate: row.logDate?.slice(0, 16).replace('T', ' '),
  expenseDate: day(row.expense?.date),
  expenseType: row.expense?.expenseType?.name ?? '',
  userName: fullName(row.expense?.user),
  claimAmount: row.expense?.claimAmount ?? 0,
}))

// Estimates and invoices: header + item rows
const document = (row) => ({
  ...mapApiRow(row),
  customerName: row.customer?.name ?? '',
  paymentTermName: row.paymentTerm?.name ?? '',
  userName: fullName(row.user),
  dueDate: day(row.dueDate),
  status: label(row.status),
  discountType: row.discountType,
})
export const estimates = createResource(`${BASE}/estimates`, (row) => ({
  ...document(row),
  estimateDate: day(row.estimateDate),
  invoiceNo: row.invoice?.invoiceNo ?? '',
}))
export const invoices = createResource(`${BASE}/invoices`, (row) => ({ ...document(row), invoiceDate: day(row.invoiceDate) }))

export const invoiceSettings = createResource('/settings/invoice-settings')

export const payments = createResource(`${BASE}/payments`, (row) => ({
  ...mapApiRow(row),
  userName: fullName(row.user),
  customerLabel: row.customer?.name ?? row.customerName ?? '',
  paymentDate: day(row.paymentDate),
  paymentStatus: label(row.paymentStatus),
  invoiceNos: (row.details ?? []).map((d) => d.invoiceNo).filter(Boolean).join(', '),
}))

export { upper, label as statusLabel, fullName }

// Pickers used by the forms: { resource, label(row) }
export const customerOptions = { resource: customers, label: (c) => c.name }
export const paymentTermOptions = { resource: paymentTerms, label: (t) => `${t.name} (${t.numberOfDays} days)` }
export const expenseTypeOptions = { resource: expenseTypes, label: (t) => t.name }
export const cityOptions = { resource: cities, label: (c) => `${c.name} (${c.districtName}, ${c.stateName})` }
export const itemProductOptions = {
  resource: products,
  label: (p) => p.displayName || p.name,
  // Choosing a product fills the item's description and HSN / SAC
  fill: (p) => ({ productDec: p.displayName || p.name, hsnSac: p.hsnSacNo ?? '', hsnSacType: p.hsnSac ?? '' }),
}
export const classOptions = { resource: expenseClasses, label: (r) => r.name }
export const allowanceTypeOptions = { resource: allowanceTypes, label: (r) => r.name }
export const payrollOptions = { resource: payrolls, label: (r) => r.name }
