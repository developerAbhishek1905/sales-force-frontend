import { FaPenToSquare, FaTrashCan } from 'react-icons/fa6'
import { IconButton, Toggle } from '../ui'

/** The "Actions" cell: active/inactive switch, edit, delete. Each one only shows if its handler is given. */
export default function RowActions({ row, busy, onToggleStatus, onEdit, onDelete }) {
  const active = row.status === 'Active'
  return (
    <div className="flex items-center gap-1">
      {onToggleStatus && (
        <Toggle checked={active} disabled={busy} label={active ? 'Active - click to deactivate' : 'Inactive - click to activate'}
          onChange={() => onToggleStatus(row)} />
      )}
      {onEdit && <IconButton icon={FaPenToSquare} label="Edit" disabled={busy} onClick={() => onEdit(row)} className={onToggleStatus ? 'ml-2' : ''} />}
      {onDelete && <IconButton icon={FaTrashCan} label="Delete" tone="danger" disabled={busy} onClick={() => onDelete(row)} />}
    </div>
  )
}
