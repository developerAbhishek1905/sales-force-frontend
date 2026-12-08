import { FaAddressCard, FaCashRegister, FaChalkboardUser, FaDesktop, FaFile, FaGripVertical, FaHeadset, FaShop, FaTags } from 'react-icons/fa6'

// Sidebar definition for the "Reports" module. Pages live in ./pages
export default {
  key: 'reports',
  label: "Reports",
  icon: FaDesktop,
  children: [{ label: "User", icon: FaCashRegister }, { label: "Field Activity Report", icon: FaShop }, { label: "Tour Programme Report", icon: FaShop }, { label: "Monthly Movement Report", icon: FaShop }, { label: "Point Collections Report", icon: FaShop }, { label: "Territory Coverage Report", icon: FaShop }, { label: "Performance Parameter", icon: FaShop }, { label: "Mechanics Points Report", icon: FaShop }, { label: "Target Vs Sales Report", icon: FaShop }, { label: "Survey Analysis Report", icon: FaShop }, { label: "Customers", icon: FaHeadset, children: [{ label: "Retailer", icon: FaShop }, { label: "Retailer Performance", icon: FaFile }, { label: "Customer Master", icon: FaAddressCard }, { label: "Calling Report", icon: FaGripVertical }, { label: "Market Intelligence", icon: FaChalkboardUser }] }, { label: "Loyalty", icon: FaTags }],
}
