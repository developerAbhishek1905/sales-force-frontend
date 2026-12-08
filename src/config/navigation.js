import { MODULES } from '../modules'
import { toSlug, toPascal } from '../utils/slug'

const buildChildren = (items, parentPath, moduleKey) =>
  items.map((item) => {
    const path = `${parentPath}/${toSlug(item.label)}`
    return item.children?.length
      ? { label: item.label, icon: item.icon, path, children: buildChildren(item.children, path, moduleKey) }
      : { label: item.label, icon: item.icon, path, moduleKey, page: toPascal(item.label) }
  })

/** Tree used by the sidebar. */
export const NAV_TREE = MODULES.map((m) => {
  const path = `/${toSlug(m.label)}`
  return m.leaf
    ? { label: m.label, icon: m.icon, path, moduleKey: m.key, page: toPascal(m.label) }
    : { label: m.label, icon: m.icon, path, children: buildChildren(m.children, path, m.key) }
})

const flatten = (nodes) => nodes.flatMap((n) => (n.children ? flatten(n.children) : [n]))

/** Flat list of pages used by the router. */
export const NAV_PAGES = flatten(NAV_TREE)
export const DEFAULT_PATH = NAV_PAGES[0].path
