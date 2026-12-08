import ListPage from '../../../components/common/ListPage'
import { SEARCH_FILTER, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { expenseLogs } from '../account.resources'
import { money } from '../documentForm'

// Read-only: the server adds a line here whenever an expense is submitted, checked or approved.
const columns = [
  { key: 'logDate', header: 'Log Date' },
  { key: 'expenseId', header: 'Expense #' },
  { key: 'userName', header: 'Employee', render: dash('userName') },
  { key: 'expenseType', header: 'Expense Type', render: dash('expenseType') },
  { key: 'expenseDate', header: 'Expense Date', render: dash('expenseDate') },
  { key: 'claimAmount', header: 'Claim Amount', render: (r) => money(r.claimAmount) },
  { key: 'statusType', header: 'Status' },
  { key: 'createdBy', header: 'Created By', render: dash('createdBy') },
]
const filters = [SEARCH_FILTER, selectFilter('userName', 'Employee'), selectFilter('statusType', 'Status'), { name: 'from', type: 'date', label: 'From Date', field: 'logDate', op: 'gte' }]

const excel = { fileName: 'expense-log', sheetName: 'Expense Log', columns: columns.map(({ key, header }) => ({ key, header })) }

export default function ExpenseLog() {
  const { rows, loading, error, reload } = useResourceList(expenseLogs)
  return (
    <ListPage title="Expense Log" addLabel={null} columns={columns} filters={filters} rows={rows} loading={loading} error={error} onRetry={reload} excel={excel} />
  )
}
