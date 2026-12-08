import { FaBoxArchive, FaCar, FaScrewdriverWrench, FaShop, FaStore, FaWrench } from 'react-icons/fa6'

// Sidebar definition for the "Customer Management" module. Pages live in ./pages
export default {
  key: 'customerManagement',
  label: "Customer Management",
  icon: FaStore,
  children: [{ label: "Distributor", icon: FaBoxArchive }, { label: "Retailer", icon: FaShop }, { label: "Workshop", icon: FaWrench }, { label: "Garage", icon: FaCar }, { label: "Mechanic", icon: FaScrewdriverWrench }],
}
