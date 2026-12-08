import { FaChartColumn, FaGem } from 'react-icons/fa6'

// Sidebar definition for the "Lead Management" module. Pages live in ./pages
export default {
  key: 'leadManagement',
  label: "Lead Management",
  icon: FaChartColumn,
  children: [{ label: "Leads", icon: FaGem }, { label: "Contacts", icon: FaGem }, { label: "Opportunities", icon: FaGem }, { label: "Opportunities Status", icon: FaGem }, { label: "Tasks", icon: FaGem }, { label: "Visit Report", icon: FaGem }],
}
