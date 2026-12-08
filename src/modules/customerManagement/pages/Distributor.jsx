import ListPage from '../../../components/common/ListPage'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import {
  CREATED_ON_COLUMN, FILES_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN, dash, selectFilter,
} from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { cityOptions, countryOptions, districtOptions, pincodeOptions, stateOptions } from '../../addressManagement/address.resources'
import { branchOptions, employeeOptions } from '../../hrManagement/hr.resources'
import {
  BUSINESS_STATUSES, CATEGORIES, CUSTOMER_SEGMENTS, MARKET_CLASSIFICATIONS, PAYMENT_METHODS, REGISTRATION_TYPES, YES_NO, distributors,
} from '../distributor.resources'

const col = (key, header) => ({ key, header, render: dash(key) })

// The table shows the key details (everything is in the form and in the Excel export).
const columns = [
  IMAGE_COLUMN('shopImage', 'Shop'), IMAGE_COLUMN('profileImage', 'Profile'),
  col('code', 'Code'), col('legalName', 'Legal Name'), col('tradeName', 'Trade Name'), col('category', 'Category'), col('businessStatus', 'Business Status'),
  col('contactPerson', 'Contact Person'), col('primaryMobile', 'Mobile'), col('primaryEmail', 'Email'),
  col('cityName', 'City'), col('stateName', 'State'), col('branchName', 'Branch'), col('gstNumber', 'GST Number'),
  col('creditLimit', 'Credit Limit'), col('salesExecutiveName', 'Sales Executive'), col('supervisorName', 'Supervisor'),
  FILES_COLUMN('documents', 'Documents'), STATUS_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]

const filters = [
  SEARCH_FILTER, selectFilter('category', 'Category'), selectFilter('businessStatus', 'Business Status'), selectFilter('branchName', 'Branch'),
  selectFilter('stateName', 'State'), selectFilter('salesExecutiveName', 'Sales Executive'), STATUS_FILTER,
]

const pick = (name, label, options, extra) => ({ name, label, type: 'select', options, placeholder: `Select ${label.toLowerCase()}`, ...extra })
const employee = (name, label, nameKey) => ({
  name, label, type: 'search-select', remote: employeeOptions, placeholder: 'Search employee',
  initialOptions: (r) => (r?.[name] ? [{ value: String(r[name]), label: r[nameKey] }] : []),
})

const fields = [
  { type: 'section', label: 'Basic Distributor Information' },
  { name: 'shopImage', label: 'Shop Image', type: 'image', side: true },
  { name: 'profileImage', label: 'Profile Image', type: 'image', side: true },
  { name: 'legalName', label: 'Distributor Legal Name', required: true },
  { name: 'tradeName', label: 'Trade / Business Name' },
  { name: 'code', label: 'Distributor Code', required: true },
  { name: 'plant', label: 'Plant', placeholder: 'Enter plant' },
  pick('category', 'Distributor Category', CATEGORIES, { required: true }),
  pick('businessStatus', 'Business Status', BUSINESS_STATUSES, { required: true }),
  { name: 'businessStartDate', label: 'Business Start Date', type: 'date' },

  { type: 'section', label: 'Contact & Communication' },
  { name: 'contactPerson', label: 'Primary Contact Person', required: true },
  { name: 'contactDesignation', label: 'Designation' },
  { name: 'primaryMobile', label: 'Primary Mobile', type: 'tel', maxLength: 10, placeholder: 'Enter 10-digit mobile number' },
  { name: 'alternateMobile', label: 'Alternate Mobile', type: 'tel', maxLength: 10, placeholder: 'Optional – 10-digit number' },
  { name: 'primaryEmail', label: 'Primary Email', type: 'email' },
  { name: 'secondaryEmail', label: 'Secondary Email', type: 'email' },

  { type: 'section', label: 'Address & Location Information' },
  { name: 'addressLine1', label: 'Billing Address Line 1', required: true, wide: true },
  { name: 'countryId', label: 'Country', type: 'select', remote: countryOptions, placeholder: 'Select country' },
  { name: 'stateId', label: 'State', type: 'select', remote: stateOptions, dependsOn: 'countryId', filterKey: 'countryId', placeholder: 'Select state' },
  { name: 'districtId', label: 'District', type: 'select', remote: districtOptions, dependsOn: 'stateId', filterKey: 'stateId', placeholder: 'Select district' },
  { name: 'cityId', label: 'City', type: 'select', remote: cityOptions, dependsOn: 'districtId', filterKey: 'districtId', placeholder: 'Select city' },
  { name: 'pincodeId', label: 'Pincode', type: 'select', remote: pincodeOptions, dependsOn: 'cityId', filterKey: 'cityId', placeholder: 'Select pincode' },
  { name: 'shippingAddress', label: 'Shipping Address', type: 'textarea', wide: true, placeholder: 'Enter shipping address' },

  { type: 'section', label: 'Business & Operational Information' },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, placeholder: 'Select branch' },
  { name: 'area', label: 'Area / Territory' },
  { name: 'beat', label: 'Beat Route', hint: 'Primary beat / route for this distributor' },
  pick('marketClassification', 'Market Classification', MARKET_CLASSIFICATIONS),
  { name: 'competitorBrands', label: 'Competitor Brands Handled', placeholder: 'Enter competitor brands handled' },

  { type: 'section', label: 'Compliance & Legal' },
  { name: 'gstNumber', label: 'GST Number', maxLength: 15 },
  { name: 'panNumber', label: 'PAN Number', maxLength: 10 },
  pick('registrationType', 'Business Registration Type', REGISTRATION_TYPES),
  { name: 'documents', label: 'Additional Documents (multiple allowed)', type: 'files', max: 5, side: true },
  { name: 'mou', label: 'MOU (Memorandum of Understanding)', type: 'file', side: true },

  { type: 'section', label: 'Banking & Financial Information' },
  { name: 'bankName', label: 'Bank Name' },
  { name: 'accountHolderName', label: 'Account Holder Name' },
  { name: 'accountNumber', label: 'Account Number' },
  { name: 'ifscCode', label: 'IFSC / SWIFT Code' },
  { name: 'bankBranchName', label: 'Bank Branch Name' },
  { name: 'creditLimit', label: 'Credit Limit Assigned', type: 'number', step: 'any' },
  { name: 'creditDays', label: 'Credit Limit Assigned (Days)', type: 'number' },
  { name: 'avgMonthlyPurchase', label: 'Average Monthly Purchase', type: 'number', step: 'any' },
  { name: 'outstandingBalance', label: 'Outstanding Balance', type: 'number', step: 'any' },
  pick('paymentMethod', 'Preferred Payment Method', PAYMENT_METHODS),
  { name: 'cancelledCheque', label: 'Image of Cancelled Cheque', type: 'file', side: true },

  { type: 'section', label: 'Sales & Performance Information' },
  { name: 'monthlySalesVolume', label: 'Monthly Sales Volume (Approx.)' },
  { name: 'productCategories', label: 'Product Categories Handled', placeholder: 'e.g. Batteries, Lubricants, Tyres' },
  pick('secondarySalesReport', 'Secondary Sales Reporting Required', YES_NO),
  { name: 'salesHistory', label: 'Last 12 Months Sales History', type: 'textarea', wide: true, placeholder: 'e.g. Jan: 50L, Feb: 55L...' },
  employee('salesExecutiveId', 'Assigned Sales Executive', 'salesExecutiveName'),
  employee('supervisorId', 'Assigned Supervisor / ASM / RSM', 'supervisorName'),
  pick('customerSegment', 'Customer Segment', CUSTOMER_SEGMENTS),

  { type: 'section', label: 'Additional Information' },
  pick('weeklyTaiAlert', 'Weekly TAI Alert', YES_NO),
  { name: 'targetVsAchievement', label: 'Target V/s Achievement Annually', placeholder: 'Enter annual target vs achievement' },
  pick('schemesUpdates', 'Schemes Updates', YES_NO),
  pick('newLaunchUpdate', 'New Launch Update', YES_NO),
  pick('paymentAlert', 'Alert for Payment', YES_NO),
  pick('pendingOrderList', 'Pending Order List', YES_NO),
  pick('inventoryStatus', 'Inventory Status', YES_NO),

  { type: 'section', label: 'Operational & Business Capacity' },
  { name: 'turnover', label: 'Turnover' },
  { name: 'staffStrength', label: 'Staff Strength' },
  { name: 'vehicleCapacity', label: 'Vehicles & Logistics Capacity' },
  { name: 'areaCoverage', label: 'Area Coverage' },
  { name: 'otherBrands', label: 'Other Manufacturers / Brands Handled' },
  { name: 'warehouseSize', label: 'Warehouse Size' },
  STATUS_FIELD,
]

// Export only: this form has too many fields (and file uploads) for a useful import sheet.
const EXPORT = [
  ['code', 'Distributor Code'], ['legalName', 'Legal Name'], ['tradeName', 'Trade Name'], ['plant', 'Plant'], ['category', 'Category'],
  ['businessStatus', 'Business Status'], ['businessStartDate', 'Business Start Date'], ['contactPerson', 'Contact Person'], ['contactDesignation', 'Designation'],
  ['primaryMobile', 'Primary Mobile'], ['alternateMobile', 'Alternate Mobile'], ['primaryEmail', 'Primary Email'], ['secondaryEmail', 'Secondary Email'],
  ['addressLine1', 'Address Line 1'], ['countryName', 'Country'], ['stateName', 'State'], ['districtName', 'District'], ['cityName', 'City'], ['pincodeValue', 'Pincode'],
  ['shippingAddress', 'Shipping Address'], ['branchName', 'Branch'], ['area', 'Area / Territory'], ['beat', 'Beat Route'],
  ['marketClassification', 'Market Classification'], ['competitorBrands', 'Competitor Brands'], ['gstNumber', 'GST Number'], ['panNumber', 'PAN Number'],
  ['registrationType', 'Registration Type'], ['bankName', 'Bank Name'], ['accountHolderName', 'Account Holder'], ['accountNumber', 'Account Number'],
  ['ifscCode', 'IFSC / SWIFT'], ['bankBranchName', 'Bank Branch'], ['creditLimit', 'Credit Limit'], ['creditDays', 'Credit Days'],
  ['avgMonthlyPurchase', 'Avg Monthly Purchase'], ['outstandingBalance', 'Outstanding Balance'], ['paymentMethod', 'Payment Method'],
  ['monthlySalesVolume', 'Monthly Sales Volume'], ['productCategories', 'Product Categories'], ['secondarySalesReport', 'Secondary Sales Report'],
  ['salesHistory', 'Sales History'], ['salesExecutiveName', 'Sales Executive'], ['supervisorName', 'Supervisor'], ['customerSegment', 'Customer Segment'],
  ['weeklyTaiAlert', 'Weekly TAI Alert'], ['targetVsAchievement', 'Target vs Achievement'], ['schemesUpdates', 'Schemes Updates'],
  ['newLaunchUpdate', 'New Launch Update'], ['paymentAlert', 'Alert for Payment'], ['pendingOrderList', 'Pending Order List'], ['inventoryStatus', 'Inventory Status'],
  ['turnover', 'Turnover'], ['staffStrength', 'Staff Strength'], ['vehicleCapacity', 'Vehicles & Logistics'], ['areaCoverage', 'Area Coverage'],
  ['otherBrands', 'Other Brands Handled'], ['warehouseSize', 'Warehouse Size'], ['status', 'Status'], ['createdOn', 'Created On'], ['updatedOn', 'Updated On'],
]
const excel = { fileName: 'distributors', sheetName: 'Distributors', columns: EXPORT.map(([key, header]) => ({ key, header })) }

export default function Distributor() {
  const { rows, loading, error, reload, save, toggleStatus, remove } = useResourceList(distributors)
  return (
    <ListPage
      title="Distributor" addLabel="Add Distributor" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel}
      onToggleStatus={toggleStatus} onDelete={remove}
      form={{
        fields, editable: true, columns: 3, sidePanel: true, accordion: true, size: 'xl', onSubmit: save,
        toValues: (r) => toFormValues(r, (row) => ({ documents: row.documents ?? [] })),
      }}
    />
  )
}
