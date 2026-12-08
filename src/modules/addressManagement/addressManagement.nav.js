import { FaCity, FaGlobe, FaLocationDot, FaMap, FaMapLocationDot, FaMapPin } from 'react-icons/fa6'

// Sidebar definition for the "Address Management" module. Pages live in ./pages
export default {
  key: 'addressManagement',
  label: "Address Management",
  icon: FaLocationDot,
  children: [{ label: "Country", icon: FaGlobe }, { label: "State", icon: FaMapLocationDot }, { label: "District", icon: FaMap }, { label: "City", icon: FaCity }, { label: "Pincode", icon: FaMapPin }],
}
