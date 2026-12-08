import { FaLock } from 'react-icons/fa6'

/** Shown when the user's roles give access to no page at all. */
export default function NoAccess() {
  return (
    <div className="mx-auto mt-24 max-w-md text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-600"><FaLock size={20} /></span>
      <h1 className="mt-4 text-lg font-semibold text-ink">No access yet</h1>
      <p className="mt-1 text-sm text-muted">Your role does not have permission to open any page. Please ask your administrator to give your role access.</p>
    </div>
  )
}
