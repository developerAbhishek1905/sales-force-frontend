import { FaBagShopping, FaBuildingColumns, FaCircleExclamation, FaDoorOpen, FaEnvelopeOpenText, FaFile, FaFire, FaLeaf, FaPeopleArrows, FaPeopleGroup, FaShieldHalved } from 'react-icons/fa6'

// Sidebar definition for the "HR Management" module. Pages live in ./pages
export default {
  key: 'hrManagement',
  label: "HR Management",
  icon: FaPeopleGroup,
  children: [{ label: "Attendance Detail Report", icon: FaCircleExclamation }, { label: "Attendance Summary Report", icon: FaFile }, { label: "Holidays", icon: FaBuildingColumns }, { label: "Leaves", icon: FaLeaf }, { label: "Resignation", icon: FaEnvelopeOpenText }, { label: "Appraisal(PMS)", icon: FaShieldHalved }, { label: "Branch", icon: FaDoorOpen }, { label: "Division", icon: FaPeopleArrows }, { label: "Designation", icon: FaBagShopping }, { label: "Departments", icon: FaFire }],
}
