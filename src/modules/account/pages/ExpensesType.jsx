import { useState } from 'react'
import ListPage from '../../../components/common/ListPage'
import NameMasterList from '../../../components/common/NameMasterList'
import { Tabs } from '../../../components/ui'
import { STATUS_EXCEL } from '../../../config/excelDefaults'
import { STATUS_FIELD, toFormValues } from '../../../config/formDefaults'
import { CREATED_ON_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN, dash, selectFilter } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { allowanceTypeOptions, allowanceTypes, classOptions, expenseClasses, expenseTypes, payrollOptions, payrolls } from '../account.resources'

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'daily', header: 'Daily', render: (r) => (r.isDaily ? 'Yes' : 'No') },
  { key: 'rate', header: 'Rate', render: dash('rate') },
  { key: 'className', header: 'Class', render: dash('className') },
  { key: 'allowanceTypeName', header: 'Allowance Type', render: dash('allowanceTypeName') },
  { key: 'payrollName', header: 'Payroll', render: dash('payrollName') },
  STATUS_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]
const filters = [SEARCH_FILTER, selectFilter('className', 'Class'), selectFilter('allowanceTypeName', 'Allowance Type'), selectFilter('payrollName', 'Payroll'), STATUS_FILTER]

const fields = [
  { name: 'name', label: 'Name', required: true, placeholder: 'e.g. Fuel', wide: true },
  { name: 'isDaily', label: 'Daily Expense', type: 'radio', initial: 'false', options: [{ value: 'true', label: 'Yes' }, { value: 'false', label: 'No' }], hint: 'Yes: the expense asks for start / end KM and works out the claim from the rate' },
  { name: 'rate', label: 'Rate', type: 'number', step: 'any', hint: 'Amount per km (used by daily expenses)' },
  { name: 'classId', label: 'Class', type: 'select', remote: classOptions, placeholder: 'Select class' },
  { name: 'allowanceTypeId', label: 'Allowance Type', type: 'select', remote: allowanceTypeOptions, placeholder: 'Select allowance type' },
  { name: 'payrollId', label: 'Payroll', type: 'select', remote: payrollOptions, placeholder: 'Select payroll' },
  STATUS_FIELD,
]

const excel = {
  fileName: 'expense-types',
  sheetName: 'Expense Types',
  importRows: expenseTypes.importRows,
  prepareRow: ({ daily, ...row }) => ({ ...row, isDaily: /^(yes|true|y|1)$/i.test(String(daily ?? '').trim()) }),
  columns: [
    { key: 'name', header: 'Name', required: true, sample: 'Fuel', note: 'Required. Must be unique.' },
    { key: 'daily', header: 'Daily', sample: 'Yes', note: 'Optional. Yes or No (default No).', value: (r) => (r.isDaily ? 'Yes' : 'No') },
    { key: 'rate', header: 'Rate', sample: '8', note: 'Optional. Amount per km.' },
    { key: 'className', header: 'Class', sample: '', note: 'Optional. Must match a class from the Classes tab.' },
    { key: 'allowanceTypeName', header: 'Allowance Type', sample: '', note: 'Optional. Must match an allowance type from its tab.' },
    { key: 'payrollName', header: 'Payroll', sample: '', note: 'Optional. Must match a payroll from its tab.' },
    STATUS_EXCEL,
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

function ExpenseTypes() {
  const { rows, loading, error, reload, refresh, save, toggleStatus, remove } = useResourceList(expenseTypes)
  return (
    <ListPage
      title="Expense Type" addLabel="Add Expense Type" columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onToggleStatus={toggleStatus} onDelete={remove}
      form={{
        fields, editable: true, onSubmit: save,
        transform: (v) => ({ ...v, isDaily: v.isDaily === 'true' }),
        toValues: (r) => toFormValues(r, (row) => ({ isDaily: String(Boolean(row.isDaily)) })),
      }}
    />
  )
}

// The three small lists live in their own tabs; Expense Type picks from them in its Class / Allowance Type / Payroll dropdowns.
const TABS = [
  { key: 'types', label: 'Expense Types', render: () => <ExpenseTypes /> },
  { key: 'classes', label: 'Classes', render: () => <NameMasterList title="Class" resource={expenseClasses} fileName="expense-classes" sample="Travel" /> },
  { key: 'allowances', label: 'Allowance Types', render: () => <NameMasterList title="Allowance Type" resource={allowanceTypes} fileName="allowance-types" sample="Daily Allowance" /> },
  { key: 'payrolls', label: 'Payrolls', render: () => <NameMasterList title="Payroll" resource={payrolls} fileName="payrolls" sample="Monthly" /> },
]

export default function ExpensesType() {
  const [tab, setTab] = useState('types')
  return (
    <div>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      {TABS.find((t) => t.key === tab).render()}
    </div>
  )
}
