// API clients + dropdown sources for HR Management (module-level so identities stay stable).
import { createResource, mapApiRow } from '../../services/createResource'

const BASE = '/hr-management'

export const departments = createResource(`${BASE}/departments`)
export const designations = createResource(`${BASE}/designations`)
export const divisions = createResource(`${BASE}/divisions`)

export const branches = createResource(`${BASE}/branches`, (row) => ({
  ...mapApiRow(row),
  warehouseName: row.warehouse?.warehouseName ?? '',
}))

const fullName = (u) => (u ? `${u.firstName} ${u.lastName}`.trim() : '')

export const appraisals = createResource(`${BASE}/appraisals`, (row) => ({
  ...mapApiRow(row),
  userName: fullName(row.user),
  employeeCode: row.user?.employeeCode ?? '',
  ratingByName: fullName(row.ratingBy),
}))

export const resignations = createResource(`${BASE}/resignations`, (row) => ({
  ...mapApiRow(row),
  userName: fullName(row.user),
  divisionName: row.division?.name ?? '',
  branchName: row.branch?.name ?? '',
  submitDate: row.submitDate?.slice(0, 10),
  dateOfJoining: row.dateOfJoining?.slice(0, 10) ?? '',
  lastWorkingDate: row.lastWorkingDate?.slice(0, 10) ?? '',
}))

// Employees, for the "pick an employee" dropdowns
const employees = createResource('/user-management/users', (row) => ({ ...row, label: `${fullName(row)}${row.employeeCode ? ` (${row.employeeCode})` : ''}` }))

export const employeeOptions = { resource: employees, label: (u) => u.label }
export const divisionOptions = { resource: divisions, label: (d) => d.name }
export const branchOptions = { resource: branches, label: (b) => b.name }

const dateOnly = (v) => v?.slice(0, 10) ?? ''

export const leaves = createResource(`${BASE}/leaves`, (row) => ({
  ...mapApiRow(row),
  userName: fullName(row.user),
  employeeCode: row.user?.employeeCode ?? '',
  leaveStatus: row.leaveStatus ? row.leaveStatus[0] + row.leaveStatus.slice(1).toLowerCase() : '',
  fromDate: dateOnly(row.fromDate),
  toDate: dateOnly(row.toDate),
}))

export const holidays = createResource(`${BASE}/holidays`, (row) => ({
  ...mapApiRow(row),
  branchName: row.branch?.name ?? '',
  holidayDate: dateOnly(row.holidayDate),
}))

// Shared by the Attendance Details and Summary reports.
export const attendances = createResource(`${BASE}/attendances`, (row) => ({
  ...mapApiRow(row),
  userName: fullName(row.user),
  employeeCode: row.user?.employeeCode ?? '',
  approveRejectByName: fullName(row.approveRejectBy),
  punchinDate: dateOnly(row.punchinDate),
  punchoutDate: dateOnly(row.punchoutDate),
}))
