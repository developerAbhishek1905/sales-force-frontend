import { FaFilter, FaMagnifyingGlass, FaRotateLeft } from 'react-icons/fa6'
import { Button, Card, Input, Select } from '../ui'

/** Renders the filter inputs described by `filters` (see config/listDefaults.js). */
export default function FilterBar({ filters, values, onChange, onApply, onReset }) {
  const control = (f) => {
    const value = values[f.name] ?? ''
    const set = (e) => onChange(f.name, e.target.value)
    if (f.type === 'select') return <Select label={f.label} options={f.resolvedOptions} value={value} onChange={set} />
    if (f.type === 'date') return <Input label={f.label} type="date" value={value} onChange={set} />
    return <Input label={f.label} icon={FaMagnifyingGlass} placeholder={f.placeholder} value={value} onChange={set} />
  }

  return (
    <Card className="mb-4 p-4">
      <form onSubmit={(e) => { e.preventDefault(); onApply() }}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filters.map((f) => <div key={f.name}>{control(f)}</div>)}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button type="button" variant="secondary" icon={FaRotateLeft} onClick={onReset}>Reset</Button>
          <Button type="submit" icon={FaFilter}>Apply Filters</Button>
        </div>
      </form>
    </Card>
  )
}
