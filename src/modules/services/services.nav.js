import { FaBriefcase, FaClockRotateLeft, FaEnvelopeCircleCheck, FaListCheck, FaNoteSticky, FaScrewdriverWrench, FaUserGroup, FaWallet } from 'react-icons/fa6'

// Sidebar definition for the "Services" module. Pages live in ./pages
export default {
  key: 'services',
  label: "Services",
  icon: FaScrewdriverWrench,
  children: [{ label: "Serial Number Transaction", icon: FaNoteSticky }, { label: "Serial Number History", icon: FaClockRotateLeft }, { label: "Complaint Type", icon: FaEnvelopeCircleCheck }, { label: "Complaints", icon: FaListCheck }, { label: "Service Bill", icon: FaWallet }, { label: "Service Bills Complaints Type", icon: FaWallet }, { label: "Claim Generation", icon: FaWallet }, { label: "Service Charge Products", icon: FaBriefcase }, { label: "Warranty Activation", icon: FaClockRotateLeft }, { label: "End Users", icon: FaUserGroup }],
}
