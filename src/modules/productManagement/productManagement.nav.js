import { FaBoxesStacked, FaBuilding, FaChartPie, FaShapes, FaTableCellsLarge, FaTableList, FaWarehouse, FaWindowRestore } from 'react-icons/fa6'

// Sidebar definition for the "Product Management" module. Pages live in ./pages
export default {
  key: 'productManagement',
  label: "Product Management",
  icon: FaBoxesStacked,
  children: [{ label: "Categories", icon: FaShapes }, { label: "Sub Category", icon: FaTableList }, { label: "Brand", icon: FaWindowRestore }, { label: "Products", icon: FaTableCellsLarge }, { label: "Units", icon: FaBuilding }, { label: "Stock", icon: FaChartPie }, { label: "SAP Stock", icon: FaChartPie }, { label: "Opening Stock", icon: FaChartPie }, { label: "Branch Opening Quantity", icon: FaChartPie }, { label: "Ware House", icon: FaWarehouse }],
}
