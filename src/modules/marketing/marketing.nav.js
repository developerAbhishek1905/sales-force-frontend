import { FaBuilding, FaPercent, FaShop, FaWandSparkles } from 'react-icons/fa6'

// Sidebar definition for the "Marketing" module. Pages live in ./pages
export default {
  key: 'marketing',
  label: "Marketing",
  icon: FaBuilding,
  children: [{ label: "Marketing Master", icon: FaShop }, { label: "New Dealer/Distributor", icon: FaPercent }, { label: "MSP Activity", icon: FaWandSparkles }],
}
