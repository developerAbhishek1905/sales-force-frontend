import { FaChalkboardUser, FaCircleDollarToSlot, FaCircleUser, FaFileInvoiceDollar, FaPlug, FaReceipt, FaTableColumns } from 'react-icons/fa6'

// Sidebar definition for the "Account" module. Pages live in ./pages
export default {
  key: 'account',
  label: "Account",
  icon: FaCircleUser,
  children: [{ label: "Expenses Type", icon: FaTableColumns }, { label: "Expense", icon: FaPlug }, { label: "Expense Log", icon: FaTableColumns }, { label: "Dealer Outstanding", icon: FaChalkboardUser }, { label: "Dealer Account Statement", icon: FaFileInvoiceDollar }, { label: "Estimate", icon: FaFileInvoiceDollar }, { label: "Invoice", icon: FaReceipt }, { label: "Payments", icon: FaCircleDollarToSlot }, { label: "Payment Terms", icon: FaCircleDollarToSlot }],
}
