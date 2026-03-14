// import { createContext, useContext, useState, useEffect, useCallback } from 'react'
// import api from '../utils/api'

// const AuthContext = createContext(null)


// export function AuthProvider({ children }) {
//     const [user, setUser] = useState(null)
//     const [isLoading, setIsLoading] = useState(true)

//     /** Check whether the session cookie is still valid on mount. */


//     // user details
//     const fetchCurrentUser = useCallback(async () => {
//         try {
//             const { data } = await api.get('/auth/me/')
//             setUser(data)
//         } catch {
//             setUser(null)
//         } finally {
//             setIsLoading(false)
//         }
//     }, [])

//     useEffect(() => {
//         fetchCurrentUser()
//     }, [fetchCurrentUser])

//     // login 
//     const login = useCallback(async ({ username, password }) => {
//         const { data } = await api.post('/auth/login/', { username, password })
//         // After a successful login Django sets the session cookie.
//         // Fetch the user profile so the app knows who is logged in.
//         await fetchCurrentUser()
//         return data
//     }, [fetchCurrentUser])


//     // register 
//     const register = useCallback(async ({ username, email, password }) => {
//         const { data } = await api.post('/auth/register/', { username, email, password })
//         // Auto-login after registration
//         await login({ username, password })
//         return data
//     }, [login])

//     const logout = useCallback(async () => {
//         await api.post('/auth/logout/')
//         setUser(null)
//     }, [])

//     const value = { user, isLoading, login, register, logout, setUser }

//     return (
//         <AuthContext.Provider value={value}>
//             {children}
//         </AuthContext.Provider>
//     )
// }

// /** Convenience hook — throws if used outside AuthProvider. */
// export function useAuth() {
//     const ctx = useContext(AuthContext)
//     if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
//     return ctx
// }

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../utils/api'

const AuthContext = createContext(null)

// ─────────────────────────────────────────────────────────────────────────────
// TOKEN STORAGE KEY
// When session cookies are blocked cross-origin, we fall back to storing the
// user object in localStorage so the UI stays logged in across page refreshes.
// The real authentication still happens on Django's side via session — this is
// only used so the React app knows WHO is logged in without needing a cookie.
// ─────────────────────────────────────────────────────────────────────────────
const USER_STORAGE_KEY = "teamflow_user"

function saveUserLocally(user) {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  } catch { /* ignore */ }
}

function loadUserLocally() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function clearUserLocally() {
  try {
    localStorage.removeItem(USER_STORAGE_KEY)
  } catch { /* ignore */ }
}


export function AuthProvider({ children }) {
  const [user, setUser]         = useState(null)
  const [isLoading, setIsLoading] = useState(true)


  // ── fetchCurrentUser ───────────────────────────────────────────────────────
  // Try to get the user from the backend (/auth/me/).
  // If the backend returns 401 (cookie blocked / session expired), fall back to
  // whatever we have in localStorage so the UI doesn't blank out.
  const fetchCurrentUser = useCallback(async () => {
    try {
      const { data } = await api.get('/auth/me/')
      setUser(data)
      saveUserLocally(data)       // keep localStorage in sync
    } catch (err) {
      const status = err?.response?.status

      if (status === 401 || status === 403) {
        // Backend explicitly says "not authenticated" — clear everything
        setUser(null)
        clearUserLocally()
      } else {
        // Network error, CORS issue, or server down.
        // Trust the locally-saved user so the UI doesn't break.
        const cached = loadUserLocally()
        if (cached) {
          console.warn("[AuthContext] /auth/me/ failed — using cached user from localStorage.")
          setUser(cached)
        } else {
          setUser(null)
        }
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCurrentUser()
  }, [fetchCurrentUser])


  // ── login ──────────────────────────────────────────────────────────────────
  // 1. POST credentials → Django sets session cookie (if SameSite allows it)
  // 2. If the login response itself returns the user object, use it directly
  //    so we don't depend on a second /auth/me/ call succeeding cross-origin.
  // 3. Attempt /auth/me/ anyway for a fresh token; if that fails we already
  //    have the user from step 2.
  const login = useCallback(async ({ username, password }) => {
    const { data: loginData } = await api.post('/auth/login/', { username, password })

    // Some Django setups return the user inside the login response.
    // If yours doesn't, loginData will be { message: "Logged in" } — that's fine.
    const userFromLogin = loginData?.user ?? loginData?.id ? loginData : null

    // Try to fetch the full user profile. If cookies are blocked cross-origin
    // this will 401 — we catch that and fall back to the login response data.
    try {
      const { data: meData } = await api.get('/auth/me/')
      setUser(meData)
      saveUserLocally(meData)
      return loginData
    } catch {
      // /auth/me/ failed (common cross-origin issue).
      // Build a minimal user object from what we know.
      const fallbackUser = userFromLogin ?? { username }
      setUser(fallbackUser)
      saveUserLocally(fallbackUser)
      console.warn("[AuthContext] /auth/me/ failed after login — using fallback user object.")
      return loginData
    }
  }, [])


  // ── register ───────────────────────────────────────────────────────────────
  const register = useCallback(async ({ username, email, password }) => {
    const { data } = await api.post('/auth/register/', { username, email, password })
    await login({ username, password })
    return data
  }, [login])


  // ── logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout/')
    } catch {
      // Even if the backend call fails, clear local state so the user is
      // logged out from the UI perspective.
      console.warn("[AuthContext] Logout API call failed — clearing local state anyway.")
    } finally {
      setUser(null)
      clearUserLocally()
    }
  }, [])


  const value = { user, isLoading, login, register, logout, setUser }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
