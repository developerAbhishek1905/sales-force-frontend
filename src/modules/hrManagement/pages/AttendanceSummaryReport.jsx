import { useMemo } from 'react'
import ListPage from '../../../components/common/ListPage'
import { SEARCH_FILTER, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { attendances } from '../hr.resources'

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm ?? '').split(':').map(Number)
  return Number.isFinite(h) ? h * 60 + (m || 0) : 0
}
const toHHMM = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
const count = (list, label) => list.filter((a) => a.attendanceStatus?.toLowerCase() === label.toLowerCase()).length

/** One row per employee per month, counted from the same attendance records the Detail report shows. */
function summarise(records) {
  const groups = new Map()
  for (const a of records) {
    const month = a.punchinDate.slice(0, 7)
    const key = `${a.userId}|${month}`
    if (!groups.has(key)) groups.set(key, { id: key, userName: a.userName, employeeCode: a.employeeCode, month, list: [] })
    groups.get(key).list.push(a)
  }
  return [...groups.values()].map(({ list, ...g }) => ({
    ...g,
    totalDays: new Set(list.map((a) => a.punchinDate)).size,
    present: count(list, 'Present'),
    absent: count(list, 'Absent'),
    halfDay: count(list, 'Half Day'),
    leave: count(list, 'Leave'),
    weeklyOff: count(list, 'Weekly Off'),
    holiday: count(list, 'Holiday'),
    workedTime: toHHMM(list.reduce((sum, a) => sum + toMinutes(a.workedTime), 0)),
  }))
}

const columns = [
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'month', header: 'Month' },
  { key: 'totalDays', header: 'Total Days' },
  { key: 'present', header: 'Present' },
  { key: 'absent', header: 'Absent' },
  { key: 'halfDay', header: 'Half Day' },
  { key: 'leave', header: 'Leave' },
  { key: 'weeklyOff', header: 'Weekly Off' },
  { key: 'holiday', header: 'Holiday' },
  { key: 'workedTime', header: 'Worked Time (HH:MM)' },
]
const filters = [SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('month', 'Month')]

// Export only: no importRows, so ListPage hides Import / Sample.
const excel = { fileName: 'attendance-summary', sheetName: 'Attendance Summary', columns: columns.map(({ key, header }) => ({ key, header })) }

export default function AttendanceSummaryReport() {
  const { rows, loading, error, reload } = useResourceList(attendances)
  const summary = useMemo(() => summarise(rows), [rows])
  return (
    <ListPage
      title="Attendance Summary Report" addLabel={null} columns={columns} filters={filters}
      rows={summary} loading={loading} error={error} onRetry={reload} excel={excel}
    />
  )
}
