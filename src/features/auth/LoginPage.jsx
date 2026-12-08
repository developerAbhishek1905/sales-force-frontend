import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { FaEye, FaEyeSlash, FaLock, FaMapLocationDot, FaRightToBracket, FaUser, FaUsers, FaChartLine } from 'react-icons/fa6'
import { Button, Input } from '../../components/ui'
import { BRAND } from '../../config/brand'
import { authService } from '../../services/authService'
import { loggedIn } from './authSlice'

const HIGHLIGHTS = [
  { icon: FaMapLocationDot, text: 'Track field visits and live team activity' },
  { icon: FaUsers, text: 'Manage users, customers and territories' },
  { icon: FaChartLine, text: 'Targets, sales and forecasts in one place' },
]

function BrandMark({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {BRAND.logo
        ? <img src={BRAND.logo} alt={BRAND.name} className="h-10 w-10 rounded-lg object-contain" />
        : <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-tile text-sm font-bold text-white">{BRAND.initials}</div>}
      <span className="text-lg font-semibold">{BRAND.name}</span>
    </div>
  )
}

export default function LoginPage() {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (name) => (e) => {
    setForm((f) => ({ ...f, [name]: e.target.value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    setFormError(null)
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = {}
    if (!form.identifier.trim()) found.identifier = 'Email or mobile is required'
    if (!form.password) found.password = 'Password is required'
    setErrors(found)
    if (Object.keys(found).length) return

    setLoading(true)
    try {
      dispatch(loggedIn(await authService.login(form.identifier, form.password)))
    } catch (error) {
      setFormError(error.message)
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-page">
      {/* Brand panel (hidden on small screens) */}
      <aside className="hidden w-1/2 flex-col justify-between bg-sidebar p-12 text-white lg:flex">
        <BrandMark />
        <div>
          <h1 className="text-4xl font-semibold leading-tight">Run your field team<br />with confidence.</h1>
          <p className="mt-4 max-w-md text-sidebar-sub">Everything your sales force needs, from attendance to territory planning.</p>
          <ul className="mt-10 space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-tile"><Icon size={16} /></span>
                <span className="text-sm text-sidebar-sub">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-sidebar-sub">&copy; {new Date().getFullYear()} {BRAND.name}</p>
      </aside>

      {/* Form */}
      <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <BrandMark className="mb-8 text-sidebar lg:hidden" />
          <h2 className="text-2xl font-semibold text-ink">Welcome back</h2>
          <p className="mb-8 mt-1 text-sm text-muted">Sign in to your account to continue.</p>

          <form onSubmit={submit} noValidate className="space-y-5">
            <Input
              label="Email or Mobile" icon={FaUser} autoComplete="username" autoFocus
              placeholder="you@company.com or 9876543210"
              value={form.identifier} onChange={set('identifier')} error={errors.identifier}
            />
            <div className="relative">
              <Input
                label="Password" icon={FaLock} type={showPassword ? 'text' : 'password'} autoComplete="current-password"
                placeholder="Enter your password" className="pr-10"
                value={form.password} onChange={set('password')} error={errors.password}
              />
              <button
                type="button" onClick={() => setShowPassword((s) => !s)} tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-[34px] text-muted hover:text-ink"
              >
                {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
              </button>
            </div>

            {formError && <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{formError}</p>}

            <Button type="submit" size="lg" icon={FaRightToBracket} disabled={loading} className="w-full justify-center">
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
