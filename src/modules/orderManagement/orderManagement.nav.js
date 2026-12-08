import { FaBagShopping, FaCartShopping, FaPercent, FaStar } from 'react-icons/fa6'

// Sidebar definition for the "Order Management" module. Pages live in ./pages
export default {
  key: 'orderManagement',
  label: "Order Management",
  icon: FaStar,
  children: [{ label: "Orders", icon: FaBagShopping }, { label: "Order Schemes", icon: FaPercent }, { label: "Order Dispatch", icon: FaCartShopping }],
}
