/** Label + hint + error wrapper shared by every form control. */
export default function Field({ label, required, error, hint, children }) {
  return (
    <label className="block text-sm">
      {label && (
        <span className="mb-1 block font-medium text-ink">
          {label}{required && <span className="ml-0.5 text-danger">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  )
}
