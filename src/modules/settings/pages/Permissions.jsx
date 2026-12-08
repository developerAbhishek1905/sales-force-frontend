import { useEffect, useMemo, useState } from 'react'
import { Button, Card, PageHeader, Select } from '../../../components/ui'
import { NAV_TREE } from '../../../config/navigation'
import { usePageAccess } from '../../../hooks/useAccess'
import { permissions, roles } from '../settings.resources'

const ACTIONS = [
  { key: 'canView', label: 'View' },
  { key: 'canAdd', label: 'Add' },
  { key: 'canEdit', label: 'Edit' },
  { key: 'canDelete', label: 'Delete' },
]
const NONE = { canView: false, canAdd: false, canEdit: false, canDelete: false }
const ALL = { canView: true, canAdd: true, canEdit: true, canDelete: true }

// Sidebar -> [{ module, pages: [{ path, label }] }]
const leaves = (node) => (node.children ? node.children.flatMap(leaves) : [{ path: node.path, label: node.label }])
const GROUPS = NAV_TREE.map((node) => ({ module: node.label, pages: leaves(node) }))
const ALL_PAGES = GROUPS.flatMap((g) => g.pages)

/** Add / Edit / Delete need View, and removing View removes them too. */
const withRules = (current, key, checked) => {
  const next = { ...current, [key]: checked }
  if (key !== 'canView' && checked) next.canView = true
  if (key === 'canView' && !checked) return { ...NONE }
  return next
}

const Box = ({ checked, onChange, label, disabled }) => (
  <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} aria-label={label} className="h-4 w-4 accent-primary-600" />
)

export default function Permissions() {
  const { canEdit } = usePageAccess() // viewing the matrix needs View; changing it needs Edit
  const [roleList, setRoleList] = useState([])
  const [roleId, setRoleId] = useState('')
  const [matrix, setMatrix] = useState({}) // path -> { canView, canAdd, canEdit, canDelete }
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(null) // { type: 'ok' | 'error', text }
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    roles.list().then(({ rows }) => setRoleList(rows.filter((r) => r.status === 'Active'))).catch((e) => setMessage({ type: 'error', text: e.message }))
  }, [])

  useEffect(() => {
    if (!roleId) return undefined
    let alive = true
    setLoading(true)
    setMessage(null)
    permissions.get(roleId)
      .then((rows) => {
        if (!alive) return
        setMatrix(Object.fromEntries(rows.map(({ page, ...flags }) => [page, flags])))
        setDirty(false)
      })
      .catch((e) => alive && setMessage({ type: 'error', text: e.message }))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [roleId])

  const get = (path) => matrix[path] ?? NONE
  const change = (paths, update) => {
    setMatrix((m) => ({ ...m, ...Object.fromEntries(paths.map((p) => [p, update(m[p] ?? NONE)])) }))
    setDirty(true)
    setMessage(null)
  }

  const roleOptions = useMemo(() => roleList.map((r) => ({ value: String(r.id), label: r.name })), [roleList])
  const columnFull = (key, pages) => pages.length > 0 && pages.every((p) => get(p.path)[key])

  const save = async () => {
    setSaving(true)
    setMessage(null)
    try {
      await permissions.save(roleId, ALL_PAGES.map((p) => ({ page: p.path, ...get(p.path) })))
      setDirty(false)
      setMessage({ type: 'ok', text: 'Permissions saved' })
    } catch (e) {
      setMessage({ type: 'error', text: e.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Permissions"
        description="Choose a role, tick what it can do on each page, then save."
        action={roleId && canEdit && <Button onClick={save} disabled={saving || loading || !dirty}>{saving ? 'Saving...' : 'Save Permissions'}</Button>}
      />

      <Card className="mb-4 p-4">
        <div className="max-w-sm">
          <Select label="Role" required options={roleOptions} placeholder="Select a role" value={roleId} onChange={(e) => setRoleId(e.target.value)} />
        </div>
      </Card>

      {message && (
        <p className={`mb-4 rounded-lg px-3 py-2 text-sm ${message.type === 'ok' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>{message.text}</p>
      )}

      {!roleId ? (
        <p className="py-16 text-center text-muted">Select a role to see its permissions.</p>
      ) : loading ? (
        <p className="py-16 text-center text-muted">Loading...</p>
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-page text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Page</th>
                {ACTIONS.map((a) => (
                  <th key={a.key} className="w-24 px-4 py-3 text-center">
                    <label className="flex flex-col items-center gap-1">
                      {a.label}
                      <Box disabled={!canEdit} label={`${a.label} for every page`} checked={columnFull(a.key, ALL_PAGES)}
                        onChange={(on) => change(ALL_PAGES.map((p) => p.path), (cur) => withRules(cur, a.key, on))} />
                    </label>
                  </th>
                ))}
                <th className="w-20 px-4 py-3 text-center">All</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((group) => {
                const paths = group.pages.map((p) => p.path)
                return [
                  <tr key={group.module} className="border-t border-line bg-primary-50/40">
                    <td className="px-4 py-2 font-semibold text-primary-600">{group.module}</td>
                    {ACTIONS.map((a) => (
                      <td key={a.key} className="px-4 py-2 text-center">
                        <Box disabled={!canEdit} label={`${a.label} for all ${group.module} pages`} checked={columnFull(a.key, group.pages)}
                          onChange={(on) => change(paths, (cur) => withRules(cur, a.key, on))} />
                      </td>
                    ))}
                    <td className="px-4 py-2 text-center">
                      <Box disabled={!canEdit} label={`Everything in ${group.module}`} checked={ACTIONS.every((a) => columnFull(a.key, group.pages))}
                        onChange={(on) => change(paths, () => (on ? ALL : NONE))} />
                    </td>
                  </tr>,
                  ...group.pages.map((page) => {
                    const cur = get(page.path)
                    return (
                      <tr key={page.path} className="border-t border-line hover:bg-page/60">
                        <td className="py-2 pl-8 pr-4">{page.label}</td>
                        {ACTIONS.map((a) => (
                          <td key={a.key} className="px-4 py-2 text-center">
                            <Box disabled={!canEdit} label={`${a.label} on ${page.label}`} checked={cur[a.key]} onChange={(on) => change([page.path], (c) => withRules(c, a.key, on))} />
                          </td>
                        ))}
                        <td className="px-4 py-2 text-center">
                          <Box disabled={!canEdit} label={`Everything on ${page.label}`} checked={ACTIONS.every((a) => cur[a.key])} onChange={(on) => change([page.path], () => (on ? ALL : NONE))} />
                        </td>
                      </tr>
                    )
                  }),
                ]
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  )
}
