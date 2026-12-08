import Button from './Button'
import Modal from './Modal'

/** "Are you sure?" dialog for destructive actions. */
export default function ConfirmDialog({ title, message, confirmLabel = 'Delete', loading = false, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="px-6 py-5 text-sm text-muted">{message}</p>
      <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading}>{loading ? 'Please wait...' : confirmLabel}</Button>
      </div>
    </Modal>
  )
}
