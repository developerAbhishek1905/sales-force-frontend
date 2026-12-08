import { FaAward, FaGear, FaLandmark, FaPaintRoller, FaShieldHalved, FaSquarePollVertical, FaUserGear } from 'react-icons/fa6'

// Sidebar definition for the "Settings" module. Pages live in ./pages
export default {
  key: 'settings',
  label: "Settings",
  icon: FaGear,
  children: [{ label: "Power BI Setting", icon: FaSquarePollVertical }, { label: "Invoice Setting", icon: FaGear }, { label: "Loyalty App Setting", icon: FaUserGear }, { label: "FieldKonnect App Setting", icon: FaShieldHalved }, { label: "Dealer portal Setting", icon: FaGear }, { label: "Status", icon: FaPaintRoller }, { label: "Roles", icon: FaLandmark }, { label: "Permissions", icon: FaAward }],
}
