// Pieces shared by the Estimate and Invoice forms (header, item rows, totals).
import { toFormValues } from '../../config/formDefaults'
import { employeeOptions } from '../hrManagement/hr.resources'
import { customerOptions, invoices, itemProductOptions, paymentTermOptions, upper } from './account.resources'

export const money = (v) => Number(v ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const num = (v) => Number(v) || 0
const round2 = (n) => Math.round(n * 100) / 100

const ITEM_COLUMNS = [
  { name: 'productId', label: 'Product', type: 'select', remote: itemProductOptions, width: 190, placeholder: 'Select product' },
  { name: 'productDec', label: 'Description', width: 190 },
  { name: 'hsnSacType', label: 'HSN / SAC', type: 'select', options: ['HSN', 'SAC'], width: 100, placeholder: '-' },
  { name: 'hsnSac', label: 'HSN / SAC No', width: 110 },
  { name: 'quantity', label: 'Quantity', type: 'number', width: 90 },
  { name: 'mrp', label: 'MRP', type: 'number', width: 100 },
  { name: 'tax', label: 'Tax %', type: 'number', width: 80 },
  { name: 'taxAmount', label: 'Tax Amount', type: 'readonly', format: money, width: 100 },
  { name: 'amount', label: 'Amount', type: 'readonly', format: money, width: 110 },
]

/** Same working-out as the server (core/documentTotals.ts) so the form shows the totals live. */
export function deriveTotals(values) {
  const details = (values.details ?? []).map((line) => {
    const base = num(line.quantity) * num(line.mrp)
    const taxAmount = round2((base * num(line.tax)) / 100)
    return { ...line, taxAmount, amount: round2(base + taxAmount) }
  })
  const subTotal = round2(details.reduce((sum, l) => sum + l.amount, 0))
  const discountAmount = round2(values.discountType === 'AMOUNT' ? num(values.discount) : (subTotal * num(values.discount)) / 100)
  const tdsAmount = round2(((subTotal - discountAmount) * num(values.tds)) / 100)
  return { details, subTotal, discountAmount, tdsAmount, grandTotal: round2(subTotal - discountAmount - tdsAmount + num(values.adjustment)) }
}

/** kind: 'estimate' | 'invoice' */
export function documentFields(kind, statuses) {
  const invoice = kind === 'invoice'
  return [
    { type: 'section', label: invoice ? 'Invoice details' : 'Estimate details' },
    { name: 'customerId', label: 'Customer', type: 'select', remote: customerOptions, required: true, placeholder: 'Select customer' },
    invoice
      ? { name: 'invoiceNo', label: 'Invoice No', hint: 'Leave empty to number it automatically' }
      : { name: 'estimateNo', label: 'Estimate No', hint: 'Leave empty to number it automatically' },
    invoice
      ? { name: 'invoiceDate', label: 'Invoice Date', type: 'date', required: true }
      : { name: 'estimateDate', label: 'Estimate Date', type: 'date', required: true },
    { name: 'orderNo', label: 'Order No' },
    { name: 'placeOfSupply', label: 'Place of Supply' },
    { name: 'paymentTermId', label: 'Payment Term', type: 'select', remote: paymentTermOptions, placeholder: 'Select term' },
    { name: 'dueDate', label: 'Due Date', type: 'date' },
    { name: 'userId', label: 'Sales Person', type: 'search-select', remote: employeeOptions, placeholder: 'Search employee',
      initialOptions: (r) => (r?.userId ? [{ value: String(r.userId), label: r.userName }] : []) },
    { name: 'status', label: 'Status', type: 'select', options: statuses, initial: 'DRAFT' },
    invoice
      ? { name: 'paidAmount', label: 'Paid Amount', type: 'number', step: 'any', initial: '0' }
      : { name: 'invoiceId', label: 'Invoice', type: 'select', remote: { resource: invoices, label: (i) => i.invoiceNo }, placeholder: 'Not invoiced yet' },

    { type: 'section', label: 'Items' },
    { name: 'details', label: 'Items', type: 'rows', columns: ITEM_COLUMNS, required: true, wide: true, addLabel: 'Add item', newRow: { quantity: 1, mrp: 0, tax: 0 }, initial: [{ quantity: 1, mrp: 0, tax: 0 }] },

    { type: 'section', label: 'Totals' },
    { name: 'subTotal', label: 'Sub Total', type: 'readonly', format: money, initial: 0 },
    { name: 'discountType', label: 'Discount Type', type: 'radio', initial: 'PERCENT', options: [{ value: 'PERCENT', label: 'Percentage (%)' }, { value: 'AMOUNT', label: 'Amount' }] },
    { name: 'discount', label: 'Discount', type: 'number', step: 'any', initial: '0' },
    { name: 'discountAmount', label: 'Discount Amount', type: 'readonly', format: money, initial: 0 },
    { name: 'tds', label: 'TDS %', type: 'number', step: 'any', initial: '0' },
    { name: 'tdsAmount', label: 'TDS Amount', type: 'readonly', format: money, initial: 0 },
    { name: 'adjustment', label: 'Adjustment', type: 'number', step: 'any', initial: '0', hint: 'Use a minus sign to reduce the total' },
    { name: 'grandTotal', label: 'Grand Total', type: 'readonly', format: money, initial: 0 },

    { type: 'section', label: 'Notes' },
    { name: 'customerNotes', label: 'Customer Notes', type: 'textarea', wide: true },
    { name: 'termsConditions', label: 'Terms & Conditions', type: 'textarea', wide: true },
  ]
}

/** Form config shared by both pages: live totals, clean item rows on save, and editing a saved row. */
export function documentForm({ kind, statuses, save }) {
  return {
    fields: documentFields(kind, statuses),
    editable: true,
    columns: 3,
    size: 'xl',
    derive: deriveTotals,
    onSubmit: save,
    transform: (values) => ({
      ...values,
      details: values.details
        .filter((l) => l.productId || l.productDec || num(l.mrp) > 0)
        .map(({ productId, productDec, hsnSac, hsnSacType, quantity, mrp, tax }) => ({ productId, productDec, hsnSac, hsnSacType, quantity, mrp, tax })),
    }),
    toValues: (row) => toFormValues(row, (r) => ({
      status: upper(r.status),
      details: (r.details ?? []).map((d) => ({
        productId: d.productId == null ? '' : String(d.productId), productDec: d.productDec ?? '', hsnSac: d.hsnSac ?? '', hsnSacType: d.hsnSacType ?? '',
        quantity: d.quantity, mrp: d.mrp, tax: d.tax, taxAmount: d.taxAmount, amount: d.amount,
      })),
    })),
  }
}
