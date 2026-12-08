// Persists the login in localStorage so a page refresh keeps the user signed in.
const KEY = 'ff_session'

export const loadSession = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
}
export const saveSession = (session) => {
  try { localStorage.setItem(KEY, JSON.stringify(session)) } catch { /* storage unavailable */ }
}
export const clearSession = () => {
  try { localStorage.removeItem(KEY) } catch { /* storage unavailable */ }
}
export const getToken = () => loadSession()?.token ?? null
