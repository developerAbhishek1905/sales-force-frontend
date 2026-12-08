import { request } from './api'

export const authService = {
  /** identifier = email or mobile number */
  /** The signed-in user with what their roles may do (`access`), so permission changes show up without signing in again. */
  me: async () => (await request('/auth/me')).data,
  login: async (identifier, password) => (await request('/auth/login', { method: 'POST', body: { identifier, password } })).data,
}
