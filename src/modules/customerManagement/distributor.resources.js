// API client + dropdown choices for Customer Management > Distributor.
import { createResource, mapApiRow } from '../../services/createResource'

const person = (u) => (u ? `${u.firstName} ${u.lastName}`.trim() : '')

export const distributors = createResource('/customer-management/distributors', (row) => ({
  ...mapApiRow(row),
  businessStartDate: row.businessStartDate?.slice(0, 10) ?? '',
  countryName: row.country?.name ?? '',
  stateName: row.state?.name ?? '',
  districtName: row.district?.name ?? '',
  cityName: row.city?.name ?? '',
  pincodeValue: row.pincode?.pincode ?? '',
  branchName: row.branch?.name ?? '',
  salesExecutiveName: person(row.salesExecutive),
  supervisorName: person(row.supervisor),
}))

export const distributorOptions = { resource: distributors, label: (d) => `${d.legalName} (${d.code})` }

// Fixed choices (no master tables for these yet).
export const CATEGORIES = ['Authorized Distributor', 'Sub Distributor', 'Super Stockist', 'Wholesaler', 'Dealer']
export const BUSINESS_STATUSES = ['Active', 'Inactive', 'On Hold', 'Under Review']
export const REGISTRATION_TYPES = ['Proprietorship', 'Partnership', 'Private Limited', 'Public Limited', 'LLP', 'HUF']
export const MARKET_CLASSIFICATIONS = ['Urban', 'Semi-Urban', 'Rural', 'Metro']
export const PAYMENT_METHODS = ['NEFT', 'RTGS', 'UPI', 'Cheque', 'Cash', 'Demand Draft']
export const CUSTOMER_SEGMENTS = ['A', 'B', 'C', 'Key Account', 'Regular']
export const YES_NO = ['Yes', 'No']
