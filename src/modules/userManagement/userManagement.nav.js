import { FaCirclePlus, FaCity, FaClipboardUser, FaFlag, FaIdBadge, FaLocationCrosshairs, FaTriangleExclamation } from 'react-icons/fa6'

// Sidebar definition for the "User Management" module. Pages live in ./pages
export default {
  key: 'userManagement',
  label: "User Management",
  icon: FaIdBadge,
  children: [{ label: "User Details", icon: FaClipboardUser }, { label: "User App details", icon: FaTriangleExclamation }, { label: "User Target", icon: FaCirclePlus }, { label: "User Live Activity", icon: FaLocationCrosshairs }, { label: "Tours", icon: FaFlag }, { label: "City Assigned", icon: FaCity }],
}
