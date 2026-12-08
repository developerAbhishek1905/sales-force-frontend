import { createSlice } from '@reduxjs/toolkit'
import { clearSession, loadSession, saveSession } from '../../services/session'

const session = loadSession()

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: session?.token ?? null, user: session?.user ?? null },
  reducers: {
    loggedIn: (state, { payload }) => {
      state.token = payload.token
      state.user = payload.user
      saveSession(payload)
    },
    /** Fresh profile (with `access`) from the server. */
    profileLoaded: (state, { payload }) => {
      state.user = payload
      saveSession({ token: state.token, user: payload })
    },
    loggedOut: (state) => {
      state.token = null
      state.user = null
      clearSession()
    },
  },
})

export const { loggedIn, loggedOut, profileLoaded } = authSlice.actions
export const selectIsAuthenticated = (state) => Boolean(state.auth.token)
export const selectCurrentUser = (state) => state.auth.user
export const selectAccess = (state) => state.auth.user?.access ?? null
export default authSlice.reducer
