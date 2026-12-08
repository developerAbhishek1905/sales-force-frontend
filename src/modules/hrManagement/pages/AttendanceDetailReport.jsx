import ListPage from '../../../components/common/ListPage'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { ATTENDANCE_STATUSES } from '../attendance.constants'
import { attendances, employeeOptions } from '../hr.resources'

const columns = [
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'punchinDate', header: 'Punch-in Date' },
  { key: 'punchinTime', header: 'Punch-in Time', render: dash('punchinTime') },
  { key: 'punchinAddress', header: 'Punch-in Address', render: dash('punchinAddress') },
  { key: 'punchinLatitude', header: 'Punch-in Latitude', render: dash('punchinLatitude') },
  { key: 'punchinLongitude', header: 'Punch-in Longitude', render: dash('punchinLongitude') },
  IMAGE_COLUMN('punchinImage', 'Punch-in Image'),
  { key: 'punchinSummary', header: 'Punch-in Summary', render: dash('punchinSummary') },
  { key: 'punchinFrom', header: 'Punch-in From', render: dash('punchinFrom') },
  { key: 'punchoutDate', header: 'Punch-out Date', render: dash('punchoutDate') },
  { key: 'punchoutTime', header: 'Punch-out Time', render: dash('punchoutTime') },
  { key: 'punchoutAddress', header: 'Punch-out Address', render: dash('punchoutAddress') },
  { key: 'punchoutLatitude', header: 'Punch-out Latitude', render: dash('punchoutLatitude') },
  { key: 'punchoutLongitude', header: 'Punch-out Longitude', render: dash('punchoutLongitude') },
  IMAGE_COLUMN('punchoutImage', 'Punch-out Image'),
  { key: 'punchoutSummary', header: 'Punch-out Summary', render: dash('punchoutSummary') },
  { key: 'workedTime', header: 'Worked Time', render: dash('workedTime') },
  { key: 'beatId', header: 'Beat', render: dash('beatId') },
  { key: 'workingType', header: 'Working Type', render: dash('workingType') },
  { key: 'attendanceStatus', header: 'Attendance Status', render: dash('attendanceStatus') },
  { key: 'remarkStatus', header: 'Remark Status', render: dash('remarkStatus') },
  { key: 'flag', header: 'Flag', render: dash('flag') },
  { key: 'approveRejectByName', header: 'Approved / Rejected By', render: dash('approveRejectByName') },
  STATUS_COLUMN, CREATED_ON_COLUMN,
]
const filters = [
  SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('attendanceStatus', 'Attendance Status'), selectFilter('workingType', 'Working Type'),
  { name: 'from', type: 'date', label: 'From Date', field: 'punchinDate', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'punchinDate', op: 'lte' },
  STATUS_FILTER,
]

const num = { type: 'number', step: 'any' }
const employee = (name, label, required, nameKey) => ({
  name, label, type: 'search-select', remote: employeeOptions, required, placeholder: 'Search employee',
  initialOptions: (r) => (r?.[name] ? [{ value: String(r[name]), label: r[nameKey] }] : []),
})
const fields = [
  { type: 'section', label: 'Employee' },
  employee('userId', 'Employee', true, 'userName'),
  { name: 'attendanceStatus', label: 'Attendance Status', type: 'select', options: ATTENDANCE_STATUSES, placeholder: 'Select status' },
  { name: 'workingType', label: 'Working Type' },
  { name: 'workedTime', label: 'Worked Time', placeholder: 'HH:MM' },

  { type: 'section', label: 'Punch in' },
  { name: 'punchinDate', label: 'Punch-in Date', type: 'date', required: true },
  { name: 'punchinTime', label: 'Punch-in Time', type: 'time' },
  { name: 'punchinFrom', label: 'Punch-in From', placeholder: 'e.g. App' },
  { name: 'punchinLatitude', label: 'Punch-in Latitude', ...num },
  { name: 'punchinLongitude', label: 'Punch-in Longitude', ...num },
  { name: 'punchinAddress', label: 'Punch-in Address' },
  { name: 'punchinSummary', label: 'Punch-in Summary' },
  { name: 'punchinImage', label: 'Punch-in Image', type: 'image' },

  { type: 'section', label: 'Punch out' },
  { name: 'punchoutDate', label: 'Punch-out Date', type: 'date' },
  { name: 'punchoutTime', label: 'Punch-out Time', type: 'time' },
  { name: 'punchoutLatitude', label: 'Punch-out Latitude', ...num },
  { name: 'punchoutLongitude', label: 'Punch-out Longitude', ...num },
  { name: 'punchoutAddress', label: 'Punch-out Address' },
  { name: 'punchoutSummary', label: 'Punch-out Summary' },
  { name: 'punchoutImage', label: 'Punch-out Image', type: 'image' },

  { type: 'section', label: 'Review' },
  { name: 'beatId', label: 'Beat', type: 'number' },
  { name: 'remarkStatus', label: 'Remark Status' },
  { name: 'flag', label: 'Flag' },
  employee('approveRejectById', 'Approved / Rejected By', false, 'approveRejectByName'),
  STATUS_FIELD,
]

const text = (key, header, sample = '', note) => ({ key, header, sample, note })
const excel = {
  fileName: 'attendance-details',
  sheetName: 'Attendance Details',
  importRows: attendances.importRows,
  columns: [
    { ...text('employeeCode', 'Employee Code', 'EMP001', 'Required on import. Must match an existing employee.'), required: true },
    { key: 'userName', header: 'Employee', exportOnly: true },
    { ...text('punchinDate', 'Punch-in Date', '2026-11-01', 'Required. YYYY-MM-DD.'), required: true },
    text('punchinTime', 'Punch-in Time', '09:30', 'HH:MM'),
    text('punchinAddress', 'Punch-in Address'),
    text('punchinLatitude', 'Punch-in Latitude', '30.9010'),
    text('punchinLongitude', 'Punch-in Longitude', '75.8573'),
    text('punchinSummary', 'Punch-in Summary'),
    text('punchinFrom', 'Punch-in From', 'App'),
    text('punchoutDate', 'Punch-out Date', '2026-11-01', 'YYYY-MM-DD'),
    text('punchoutTime', 'Punch-out Time', '18:30', 'HH:MM'),
    text('punchoutAddress', 'Punch-out Address'),
    text('punchoutLatitude', 'Punch-out Latitude'),
    text('punchoutLongitude', 'Punch-out Longitude'),
    text('punchoutSummary', 'Punch-out Summary'),
    text('workedTime', 'Worked Time', '09:00', 'HH:MM'),
    text('beatId', 'Beat'),
    text('workingType', 'Working Type'),
    text('attendanceStatus', 'Attendance Status', 'Present', `Optional. ${ATTENDANCE_STATUSES.join(', ')}.`),
    text('remarkStatus', 'Remark Status'),
    text('flag', 'Flag'),
    { key: 'approveRejectByName', header: 'Approved / Rejected By', exportOnly: true },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

export default function AttendanceDetailReport() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(attendances)
  return (
    <ListPage
      title="Attendance Detail Report" addLabel="Add Attendance" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: toFormValues, columns: 3, size: 'xl' }}
    />
  )
}
