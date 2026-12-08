import { FaFile, FaImage, FaPen, FaPersonSwimming, FaShop, FaSquareCheck, FaWater } from 'react-icons/fa6'

// Sidebar definition for the "Beats Management" module. Pages live in ./pages
export default {
  key: 'beatsManagement',
  label: "Beats Management",
  icon: FaWater,
  children: [{ label: "Beats", icon: FaPersonSwimming }, { label: "Beats Details", icon: FaWater }, { label: "Checkin", icon: FaSquareCheck }, { label: "Visit Report", icon: FaFile }, { label: "Visit Type", icon: FaPen }, { label: "Master VisitReport", icon: FaShop }, { label: "Beat Adherence", icon: FaImage }, { label: "Adherence Summary", icon: FaFile }],
}
