import ListPage from '../../../components/common/ListPage'
import { toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { branchOptions, divisionOptions, employeeOptions, resignations } from '../hr.resources'

const columns = [
  { key: 'submitDate', header: 'Submit Date' },
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'divisionName', header: 'Division', render: dash('divisionName') },
  { key: 'branchName', header: 'Branch', render: dash('branchName') },
  { key: 'notice', header: 'Notice', render: dash('notice') },
  { key: 'dateOfJoining', header: 'Date of Joining', render: dash('dateOfJoining') },
  { key: 'lastWorkingDate', header: 'Last Working Date', render: dash('lastWorkingDate') },
  { key: 'cugSimNo', header: 'CUG SIM No', render: dash('cugSimNo') },
  { key: 'personalEmail', header: 'Personal Email', render: dash('personalEmail') },
  { key: 'personalMobile', header: 'Personal Mobile', render: dash('personalMobile') },
  { key: 'reason', header: 'Reason', render: dash('reason') },
  { key: 'address', header: 'Address', render: dash('address') },
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('divisionName', 'Division'), selectFilter('branchName', 'Branch')]

const fields = [
  { name: 'submitDate', label: 'Submit Date', type: 'date', required: true },
  { name: 'userId', label: 'Employee', type: 'search-select', remote: employeeOptions, required: true, placeholder: 'Search employee',
    initialOptions: (r) => (r ? [{ value: String(r.userId), label: r.userName }] : []) },
  { name: 'employeeCode', label: 'Employee Code' },
  { name: 'divisionId', label: 'Division', type: 'select', remote: divisionOptions, placeholder: 'Select division' },
  { name: 'branchId', label: 'Branch', type: 'select', remote: branchOptions, placeholder: 'Select branch' },
  { name: 'notice', label: 'Notice', placeholder: 'e.g. 30 days' },
  { name: 'dateOfJoining', label: 'Date of Joining', type: 'date' },
  { name: 'lastWorkingDate', label: 'Last Working Date', type: 'date' },
  { name: 'cugSimNo', label: 'CUG SIM No' },
  { name: 'personalEmail', label: 'Personal Email', type: 'email' },
  { name: 'personalMobile', label: 'Personal Mobile', type: 'tel' },
  { name: 'reason', label: 'Reason', type: 'textarea', wide: true },
  { name: 'address', label: 'Address', type: 'textarea', wide: true },
]

const excel = {
  fileName: 'resignations',
  sheetName: 'Resignations',
  importRows: resignations.importRows,
  columns: [
    { key: 'submitDate', header: 'Submit Date', required: true, sample: '2026-11-01', note: 'Required. Format YYYY-MM-DD.' },
    { key: 'userName', header: 'Employee', exportOnly: true },
    { key: 'employeeCode', header: 'Employee Code', required: true, sample: 'EMP001', note: 'Required on import. Must match an existing employee.' },
    { key: 'divisionName', header: 'Division', sample: 'Electrical', note: 'Optional. Must match an existing division.' },
    { key: 'branchName', header: 'Branch', sample: 'West', note: 'Optional. Must match an existing branch.' },
    { key: 'notice', header: 'Notice', sample: '30 days' },
    { key: 'dateOfJoining', header: 'Date of Joining', sample: '2022-04-01', note: 'Optional. YYYY-MM-DD.' },
    { key: 'lastWorkingDate', header: 'Last Working Date', sample: '2026-12-01', note: 'Optional. YYYY-MM-DD.' },
    { key: 'cugSimNo', header: 'CUG SIM No', sample: '' },
    { key: 'personalEmail', header: 'Personal Email', sample: '' },
    { key: 'personalMobile', header: 'Personal Mobile', sample: '' },
    { key: 'reason', header: 'Reason', sample: '' },
    { key: 'address', header: 'Address', sample: '' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

export default function Resignation() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(resignations)
  return (
    <ListPage
      title="Resignation" addLabel="Add Resignation" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: (r) => toFormValues(r), columns: 2, size: 'lg' }}
    />
  )
}
