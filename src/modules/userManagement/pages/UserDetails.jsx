import ListPage from '../../../components/common/ListPage'
import { SEARCH_FILTER, selectFilter, STATUS_COLUMN, STATUS_FILTER } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { cityOptions } from '../../addressManagement/address.resources'
import { createResource, mapApiRow } from '../../../services/createResource'
import { formatDate } from '../../../utils/format'

const fullName = (u) => `${u.firstName} ${u.lastName}`

// Module-level so identities stay stable (see useResourceList / FieldControl).
const users = createResource('/user-management/users', (row) => ({
  ...mapApiRow(row),
  fullName: fullName(row),
  roleNames: (row.roles ?? []).join(', '),
}))
const reportingUsers = { resource: users, label: fullName }

const dash = (key) => (row) => row[key] || '-'
const columns = [
  { key: 'employeeCode', header: 'Emp. Code', render: dash('employeeCode') },
  { key: 'fullName', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'mobile', header: 'Mobile' },
  { key: 'roleNames', header: 'Roles', render: dash('roleNames') },
  { key: 'designation', header: 'Designation', render: dash('designation') },
  { key: 'zone', header: 'Zone', render: dash('zone') },
  { key: 'joiningDate', header: 'Joining Date', render: (r) => formatDate(r.joiningDate) },
  STATUS_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('zone', 'Zone'), selectFilter('designation', 'Designation'), STATUS_FILTER]

const ROLES = ['Admin', 'ASM', 'BE', 'BM', 'Distributor', 'RM', 'SR.BE', 'subAdmin', 'superadmin']
const ZONES = ['West', 'East', 'South', 'North', 'Central', 'HO', 'Northeast', 'Northwest']
const YES_NO = [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]
const balance = (name, label, hint) => ({ name, label, type: 'number', step: '0.5', initial: '0', hint })

const fields = [
  { type: 'section', label: 'Account' },
  { name: 'firstName', label: 'First Name', required: true },
  { name: 'lastName', label: 'Last Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'mobile', label: 'Mobile', type: 'tel', required: true, maxLength: 15 },
  { name: 'password', label: 'Password', type: 'password', requiredWhenCreating: true, hint: 'Minimum 8 characters', editHint: 'Leave blank to keep the current password' },
  { name: 'roles', label: 'Roles', type: 'checkbox-group', options: ROLES, wide: true },

  { type: 'section', label: 'Employment' },
  { name: 'employeeCode', label: 'Employee Code' },
  { name: 'employeeSuperCode', label: 'Employee Super Code' },
  { name: 'department', label: 'Department', placeholder: 'Department' },
  { name: 'designationCode', label: 'Designation Code' },
  { name: 'designation', label: 'Designation', placeholder: 'Designation' },
  { name: 'division', label: 'Division', placeholder: 'Division' },
  { name: 'zone', label: 'Zone', type: 'select', options: ZONES, placeholder: 'Select Branch' },
  { name: 'level', label: 'Level' },
  { name: 'travelPolicy', label: 'Travel Policy', placeholder: 'Pay roll' },
  { name: 'reportingToId', label: 'Reporting To', type: 'select', remote: reportingUsers, excludeSelf: true, placeholder: 'Select Reporting' },
  { name: 'joiningDate', label: 'Joining Date', type: 'date' },
  { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
  { name: 'confirmationDate', label: 'Date of Confirmation', type: 'date' },
  { name: 'leavingDate', label: 'Date of Leaving', type: 'date' },

  { type: 'section', label: 'Leave Balance' },
  balance('elBalance', 'Earned Leave (EL) Balance', '1 EL earned per 20 working days (credited next year after joining)'),
  balance('clBalance', 'Casual Leave (CL) Balance', '0.5 CL earned per 20 working days (credited after 20 days)'),
  balance('slBalance', 'Sick Leave (SL) Balance', '0.5 SL earned per 20 working days (credited after 20 days)'),
  balance('compOffBalance', 'Comp Off'),

  { type: 'section', label: 'Location & Territory' },
  { name: 'baseLocation', label: 'Base Location' },
  { name: 'baseLatitude', label: 'Base Location Latitude', type: 'number', step: 'any', placeholder: 'e.g. 30.9010' },
  { name: 'baseLongitude', label: 'Base Location Longitude', type: 'number', step: 'any', placeholder: 'e.g. 75.8573' },
  { name: 'cityIds', label: 'Assign Cities', type: 'search-multiselect', remote: cityOptions, initialOptions: (u) => (u?.cities ?? []).map((c) => ({ value: String(c.id), label: c.name })), placeholder: 'Search cities to assign...', wide: true },

  { type: 'section', label: 'Access' },
  { name: 'attendanceSummaryReport', label: 'Attendance Summary Report', type: 'radio', options: YES_NO, initial: 'no' },
  { name: 'tourPlan', label: 'Tour Plan', type: 'radio', options: YES_NO, initial: 'no' },
]

// Form values are strings; the API wants numbers / booleans. Blank clears a nullable field.
const num = (v) => (v === '' ? undefined : Number(v))
const numOrNull = (v) => (v === '' ? null : Number(v))
const toPayload = ({ password, ...v }) => ({
  ...v,
  ...(password && { password }),          // blank on edit = keep current password
  reportingToId: numOrNull(v.reportingToId),
  elBalance: num(v.elBalance),
  clBalance: num(v.clBalance),
  slBalance: num(v.slBalance),
  compOffBalance: num(v.compOffBalance),
  baseLatitude: numOrNull(v.baseLatitude),
  baseLongitude: numOrNull(v.baseLongitude),
  cityIds: v.cityIds.map(Number),
  attendanceSummaryReport: v.attendanceSummaryReport === 'yes',
  tourPlan: v.tourPlan === 'yes',
})

// A saved user -> the string values the form inputs expect (used by Edit).
const day = (iso) => iso?.slice(0, 10) ?? ''
const str = (v) => (v === null || v === undefined ? '' : String(v))
const toValues = (u) => ({
  ...Object.fromEntries(fields.filter((f) => f.name && u[f.name] !== undefined).map((f) => [f.name, u[f.name] ?? ''])),
  roles: u.roles ?? [],
  reportingToId: str(u.reportingToId),
  joiningDate: day(u.joiningDate),
  dateOfBirth: day(u.dateOfBirth),
  confirmationDate: day(u.confirmationDate),
  leavingDate: day(u.leavingDate),
  elBalance: str(u.elBalance),
  clBalance: str(u.clBalance),
  slBalance: str(u.slBalance),
  compOffBalance: str(u.compOffBalance),
  baseLatitude: str(u.baseLatitude),
  baseLongitude: str(u.baseLongitude),
  cityIds: (u.cities ?? []).map((c) => String(c.id)),
  attendanceSummaryReport: u.attendanceSummaryReport ? 'yes' : 'no',
  tourPlan: u.tourPlan ? 'yes' : 'no',
  password: '',
})

// Excel: columns of the import template / export file.
// Reporting To and Assign Cities are set from the form (they need lookups), not from Excel.
const YES_NO_NOTE = 'Optional. Yes or No (default No).'
const isoDay = (u, key) => u[key]?.slice(0, 10) ?? ''
const text = (key, header, note = 'Optional.', sample = '') => ({ key, header, note, sample })
const excel = {
  fileName: 'users',
  sheetName: 'Users',
  importRows: users.importRows,
  columns: [
    { key: 'firstName', header: 'First Name', required: true, sample: 'Rahul', note: 'Required.' },
    { key: 'lastName', header: 'Last Name', required: true, sample: 'Sharma', note: 'Required.' },
    { key: 'email', header: 'Email', required: true, sample: 'rahul@company.com', note: 'Required. Must be unique.' },
    { key: 'mobile', header: 'Mobile', required: true, sample: '9876543210', note: 'Required. 10-15 digits. Must be unique.' },
    { key: 'password', header: 'Password', required: true, importOnly: true, sample: 'Welcome@123', note: 'Required. At least 8 characters.' },
    { key: 'roles', header: 'Roles', sample: 'ASM, RM', note: `Optional. Comma separated: ${ROLES.join(', ')}.`, value: (u) => u.roleNames },
    text('employeeCode', 'Employee Code', 'Optional. Must be unique.', 'EMP001'),
    text('employeeSuperCode', 'Employee Super Code'),
    text('department', 'Department', 'Optional.', 'Sales'),
    text('designationCode', 'Designation Code'),
    text('designation', 'Designation', 'Optional.', 'Area Manager'),
    text('division', 'Division'),
    text('zone', 'Zone', `Optional. ${ZONES.join(', ')}.`, 'North'),
    text('level', 'Level'),
    text('travelPolicy', 'Travel Policy'),
    { key: 'joiningDate', header: 'Joining Date', sample: '2026-01-05', note: 'Optional. Date as YYYY-MM-DD.', value: (u) => isoDay(u, 'joiningDate') },
    { key: 'dateOfBirth', header: 'Date of Birth', sample: '1995-06-20', note: 'Optional. Date as YYYY-MM-DD.', value: (u) => isoDay(u, 'dateOfBirth') },
    { key: 'confirmationDate', header: 'Date of Confirmation', note: 'Optional. Date as YYYY-MM-DD.', value: (u) => isoDay(u, 'confirmationDate') },
    { key: 'leavingDate', header: 'Date of Leaving', note: 'Optional. Date as YYYY-MM-DD.', value: (u) => isoDay(u, 'leavingDate') },
    { key: 'elBalance', header: 'EL Balance', sample: '0', note: 'Optional number (default 0).' },
    { key: 'clBalance', header: 'CL Balance', sample: '0', note: 'Optional number (default 0).' },
    { key: 'slBalance', header: 'SL Balance', sample: '0', note: 'Optional number (default 0).' },
    { key: 'compOffBalance', header: 'Comp Off', sample: '0', note: 'Optional number (default 0).' },
    text('baseLocation', 'Base Location'),
    { key: 'baseLatitude', header: 'Base Latitude', note: 'Optional number.' },
    { key: 'baseLongitude', header: 'Base Longitude', note: 'Optional number.' },
    { key: 'attendanceSummaryReport', header: 'Attendance Summary Report', sample: 'No', note: YES_NO_NOTE, value: (u) => (u.attendanceSummaryReport ? 'Yes' : 'No') },
    { key: 'tourPlan', header: 'Tour Plan', sample: 'No', note: YES_NO_NOTE, value: (u) => (u.tourPlan ? 'Yes' : 'No') },
    { key: 'status', header: 'Status', sample: 'Active', note: 'Optional. Active, Inactive or Pending (default Active).' },
  ],
  // Excel text -> API values
  prepareRow: (row) => ({
    ...row,
    roles: (row.roles ?? '').split(',').map((r) => r.trim()).filter(Boolean),
    attendanceSummaryReport: /^(yes|y|true|1)$/i.test(row.attendanceSummaryReport ?? ''),
    tourPlan: /^(yes|y|true|1)$/i.test(row.tourPlan ?? ''),
  }),
}

export default function UserDetails() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(users)

  return (
    <ListPage
      title="User Details"
      addLabel="Add User"
      columns={columns}
      filters={filters}
      rows={rows}
      loading={loading}
      error={error}
      onRetry={reload}
      excel={{ ...excel, onImported: refresh }}
      onToggleStatus={toggleStatus}
      onDelete={remove}
      form={{
        editable: true,
        toValues,
        title: 'Register User',
        submitLabel: 'Register',
        fields,
        columns: 3,
        size: 'xl',
        transform: toPayload,
        onSubmit: save,
      }}
    />
  )
}
