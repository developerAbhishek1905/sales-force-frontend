import { FaUserTag, FaUsers } from 'react-icons/fa6'

// Sidebar definition for the "Dashboard" module. Pages live in ./pages
export default {
  key: 'dashboard',
  label: "Dashboard",
  icon: FaUsers,
  children: [{ label: "Dealer Dashboard", icon: FaUserTag }, { label: "Sales", icon: FaUserTag }, { label: "Employee Related Expenses", icon: FaUserTag }],
}
