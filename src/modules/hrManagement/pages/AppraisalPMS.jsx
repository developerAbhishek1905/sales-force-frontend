import ListPage from '../../../components/common/ListPage'
import { toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { appraisals, employeeOptions } from '../hr.resources'

const columns = [
  { key: 'userName', header: 'Employee' },
  { key: 'employeeCode', header: 'Employee Code', render: dash('employeeCode') },
  { key: 'year', header: 'Year', render: dash('year') },
  { key: 'appraisalSession', header: 'Appraisal Session', render: dash('appraisalSession') },
  { key: 'appraisalType', header: 'Appraisal Type', render: dash('appraisalType') },
  { key: 'weightageId', header: 'Weightage', render: dash('weightageId') },
  { key: 'kra', header: 'KRA', render: dash('kra') },
  { key: 'target', header: 'Target', render: dash('target') },
  { key: 'achievement', header: 'Achievement', render: dash('achievement') },
  { key: 'actual', header: 'Actual', render: dash('actual') },
  { key: 'rating', header: 'Rating', render: dash('rating') },
  { key: 'ratingByName', header: 'Rating By', render: dash('ratingByName') },
  { key: 'grade', header: 'Grade', render: dash('grade') },
  { key: 'remark', header: 'Remark', render: dash('remark') },
  CREATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('year', 'Year'), selectFilter('appraisalSession', 'Session')]

const num = { type: 'number', step: 'any' }
const fields = [
  { name: 'userId', label: 'Employee', type: 'search-select', remote: employeeOptions, required: true, placeholder: 'Search employee',
    initialOptions: (r) => (r ? [{ value: String(r.userId), label: r.userName }] : []) },
  { name: 'year', label: 'Year', type: 'number', placeholder: 'e.g. 2026' },
  { name: 'appraisalSession', label: 'Appraisal Session', placeholder: 'e.g. Apr 2026 - Mar 2027' },
  { name: 'appraisalType', label: 'Appraisal Type', placeholder: 'e.g. Annual' },
  { name: 'weightageId', label: 'Weightage', type: 'number' },
  { name: 'kra', label: 'KRA' },
  { name: 'target', label: 'Target', ...num },
  { name: 'achievement', label: 'Achievement', ...num },
  { name: 'actual', label: 'Actual', ...num },
  { name: 'rating', label: 'Rating', ...num },
  { name: 'ratingById', label: 'Rating By', type: 'search-select', remote: employeeOptions, placeholder: 'Search employee',
    initialOptions: (r) => (r?.ratingById ? [{ value: String(r.ratingById), label: r.ratingByName }] : []) },
  { name: 'grade', label: 'Grade' },
  { name: 'remark', label: 'Remark', type: 'textarea', wide: true },
]

const excel = {
  fileName: 'appraisals',
  sheetName: 'Appraisals',
  importRows: appraisals.importRows,
  columns: [
    { key: 'userName', header: 'Employee', exportOnly: true },
    { key: 'employeeCode', header: 'Employee Code', required: true, sample: 'EMP001', note: 'Required on import. Must match an existing employee.' },
    { key: 'year', header: 'Year', sample: '2026' },
    { key: 'appraisalSession', header: 'Appraisal Session', sample: 'Apr 2026 - Mar 2027' },
    { key: 'appraisalType', header: 'Appraisal Type', sample: 'Annual' },
    { key: 'weightageId', header: 'Weightage', sample: '' },
    { key: 'kra', header: 'KRA', sample: 'Sales growth' },
    { key: 'target', header: 'Target', sample: '100' },
    { key: 'achievement', header: 'Achievement', sample: '90' },
    { key: 'actual', header: 'Actual', sample: '90' },
    { key: 'rating', header: 'Rating', sample: '4' },
    { key: 'ratingByName', header: 'Rating By', exportOnly: true },
    { key: 'grade', header: 'Grade', sample: 'A' },
    { key: 'remark', header: 'Remark', sample: '' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

export default function AppraisalPMS() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(appraisals)
  return (
    <ListPage
      title="Appraisal (PMS)" addLabel="Add Appraisal" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save, toValues: (r) => toFormValues(r), columns: 3, size: 'xl' }}
    />
  )
}
