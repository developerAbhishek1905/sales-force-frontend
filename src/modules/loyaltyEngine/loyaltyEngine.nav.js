import { FaAward, FaBookOpen, FaCertificate, FaClockRotateLeft, FaGift, FaMobileScreenButton, FaMoneyBillTransfer, FaPencil, FaQrcode } from 'react-icons/fa6'

// Sidebar definition for the "Loyalty Engine" module. Pages live in ./pages
export default {
  key: 'loyaltyEngine',
  label: "Loyalty Engine",
  icon: FaAward,
  children: [{ label: "Loyalty Schemes", icon: FaPencil }, { label: "Transaction Coupon History", icon: FaClockRotateLeft }, { label: "Mobile App Users", icon: FaMobileScreenButton }, { label: "Damage QR Entries", icon: FaQrcode }, { label: "Redemption", icon: FaMoneyBillTransfer }, { label: "Gift Catalogue", icon: FaBookOpen }, { label: "Gift Categories", icon: FaGift }, { label: "Gift Sub Categories", icon: FaGift }, { label: "Gift Model", icon: FaGift }, { label: "Gift Brand", icon: FaGift }, { label: "Customer KYC", icon: FaCertificate }],
}
