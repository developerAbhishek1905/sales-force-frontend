import { FaLifeRing, FaPersonSwimming } from 'react-icons/fa6'

// Sidebar definition for the "Supports Management" module. Pages live in ./pages
export default {
  key: 'supportsManagement',
  label: "Supports Management",
  icon: FaLifeRing,
  children: [{ label: "Supports", icon: FaPersonSwimming }],
}
