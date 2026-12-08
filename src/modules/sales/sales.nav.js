import { FaBuildingColumns, FaGraduationCap, FaHandHoldingDollar } from 'react-icons/fa6'

// Sidebar definition for the "Sales" module. Pages live in ./pages
export default {
  key: 'sales',
  label: "Sales",
  icon: FaHandHoldingDollar,
  children: [{ label: "Dealer distributor target vs achievement", icon: FaGraduationCap }, { label: "Branch Wise Sales Target", icon: FaBuildingColumns }, { label: "Primary Scheme", icon: FaBuildingColumns }, { label: "Primary Scheme Report", icon: FaBuildingColumns }],
}
