import { FaAddressCard, FaCircleDot, FaClipboardList, FaFaceSmile, FaKey, FaNewspaper, FaPenRuler, FaRightToBracket, FaScaleBalanced, FaUserTag, FaUsers } from 'react-icons/fa6'

// Sidebar definition for the "Customers" module. Pages live in ./pages
export default {
  key: 'customers',
  label: "Customers",
  icon: FaUsers,
  children: [{ label: "Customer Master", icon: FaUserTag }, { label: "Upload Balance Confirmation", icon: FaScaleBalanced }, { label: "Customer Types", icon: FaNewspaper }, { label: "Firm Types", icon: FaCircleDot }, { label: "Customers Login", icon: FaRightToBracket }, { label: "Customers Survey", icon: FaFaceSmile }, { label: "Survey Field", icon: FaPenRuler }, { label: "Market Intelligence", icon: FaKey }, { label: "Address", icon: FaAddressCard }, { label: "Dealer / Distributor Appointment", icon: FaClipboardList }],
}
