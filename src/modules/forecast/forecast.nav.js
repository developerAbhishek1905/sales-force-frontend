import { FaTowerBroadcast, FaWarehouse } from 'react-icons/fa6'

// Sidebar definition for the "Forecast" module. Pages live in ./pages
export default {
  key: 'forecast',
  label: "Forecast",
  icon: FaTowerBroadcast,
  children: [{ label: "Planned S&OP", icon: FaWarehouse }, { label: "S&OP Forecast", icon: FaWarehouse }],
}
