import { FaMagnifyingGlass, FaRightFromBracket } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { loggedOut, selectCurrentUser } from '../../features/auth/authSlice'
import { Input } from '../ui'

export default function Header() {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const name = user ? `${user.firstName} ${user.lastName}` : ''

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-8 py-3">
      <div className="w-72"><Input icon={FaMagnifyingGlass} placeholder="Search..." /></div>
      <div className="flex items-center gap-3">
        <div className="text-right leading-tight">
          <p className="text-sm font-medium text-ink">{name}</p>
          {user?.roles?.length > 0 && <p className="text-xs text-muted">{user.roles.join(', ')}</p>}
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
          {(user?.firstName?.[0] ?? 'U').toUpperCase()}
        </div>
        <button type="button" onClick={() => dispatch(loggedOut())} title="Sign out" aria-label="Sign out"
          className="rounded-lg p-2 text-muted hover:bg-page hover:text-danger">
          <FaRightFromBracket size={16} />
        </button>
      </div>
    </header>
  )
}
