// import axios from 'axios'

// /**
//  * Axios instance pre-configured for the Django backend.
//  * - Sends cookies with every request (session-based auth).
//  * - Automatically attaches the CSRF token from cookies.
//  */
// const api = axios.create({
//   baseURL: '/api',
//   withCredentials: true,          // required for session cookies
//   headers: { 'Content-Type': 'application/json' },
// })

// /** Read the CSRF token Django places in the `csrftoken` cookie. */
// function getCsrfToken() {
//   const match = document.cookie.match(/csrftoken=([^;]+)/)
//   return match ? match[1] : ''
// }

// // Attach CSRF token before every mutating request
// api.interceptors.request.use((config) => {
//   const safeMethods = ['get', 'head', 'options', 'trace']
//   if (!safeMethods.includes(config.method)) {
//     config.headers['X-CSRFToken'] = getCsrfToken()
//   }
//   return config
// })

// // Global response error interceptor
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Let the calling component handle the error; just re-throw
//     return Promise.reject(error)
//   },
// )

// export default api


// import axios from "axios"

// // basic url. 
// // const BASE_URL = "http://localhost:8000/api"
// const BASE_URL = "https://hasnatanwar.pythonanywhere.com/api"

// const api = axios.create({
//   baseURL: BASE_URL,
//   withCredentials: true, // send Django session cookies
//   headers: {
//     "Content-Type": "application/json",
//   },
// })

// /* Get CSRF token from Django cookie */
// function getCsrfToken() {
//   const match = document.cookie.match(/csrftoken=([^;]+)/)
//   return match ? match[1] : ""
// }

// /* Add CSRF token to POST/PUT/PATCH/DELETE requests */
// api.interceptors.request.use((config) => {
//   const safeMethods = ["get", "head", "options", "trace"]

//   if (!safeMethods.includes(config.method)) {
//     config.headers["X-CSRFToken"] = getCsrfToken()
//   }

//   return config
// })

// export default api



// import axios from "axios"

// // ─────────────────────────────────────────────────────────────────────────────
// // BASE URL
// // Switch between local dev and production by changing this one line.
// // ─────────────────────────────────────────────────────────────────────────────
// const BASE_URL = "https://HasnatAnwar.pythonanywhere.com/api"
// // const BASE_URL = "http://localhost:8000/api"   // ← uncomment for local dev


// const api = axios.create({
//   baseURL: BASE_URL,
//   withCredentials: true,          // must be true for cross-origin session cookies
//   headers: {
//     "Content-Type": "application/json",
//     // Tell Django we are an XHR request — some DRF views check this
//     "X-Requested-With": "XMLHttpRequest",
//   },
// })


// // ─────────────────────────────────────────────────────────────────────────────
// // CSRF TOKEN
// // On cross-origin requests the browser will NOT automatically share the
// // csrftoken cookie unless SameSite=None; Secure is set on Django's side.
// // We grab it from the cookie if it exists, otherwise we ask Django for it
// // first via GET /auth/csrf/ before the real request fires.
// // ─────────────────────────────────────────────────────────────────────────────
// function getCsrfToken() {
//   const match = document.cookie.match(/csrftoken=([^;]+)/)
//   return match ? match[1] : ""
// }

// /** Ask Django to set the csrftoken cookie (hits a lightweight endpoint). */
// async function fetchCsrfCookie() {
//   try {
//     // Django's built-in CSRF cookie view — make sure you wire it in urls.py
//     // from django.views.decorators.csrf import ensure_csrf_cookie
//     // path('api/auth/csrf/', ensure_csrf_cookie(lambda r: JsonResponse({})))
//     await api.get("/auth/csrf/")
//   } catch {
//     // Silently ignore — some setups don't need this
//   }
// }

// let csrfFetched = false   // only fetch once per session

// api.interceptors.request.use(async (config) => {
//   const safeMethods = ["get", "head", "options", "trace"]

//   if (!safeMethods.includes(config.method)) {
//     // If we don't have a CSRF token yet, fetch it first
//     if (!getCsrfToken() && !csrfFetched) {
//       csrfFetched = true
//       await fetchCsrfCookie()
//     }

//     const token = getCsrfToken()
//     if (token) {
//       config.headers["X-CSRFToken"] = token
//     }
//   }

//   return config
// })


// // ─────────────────────────────────────────────────────────────────────────────
// // RESPONSE INTERCEPTOR
// // Log 401s clearly so you can see session/cookie issues in devtools.
// // ─────────────────────────────────────────────────────────────────────────────
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.warn("[api] 401 Unauthorized — session may have expired or cookie was blocked.")
//     }
//     if (error.response?.status === 403) {
//       console.warn("[api] 403 Forbidden — CSRF token may be missing or invalid.")
//     }
//     return Promise.reject(error)
//   }
// )


// export default api


import axios from "axios"

const BASE_URL = "https://hasnatanwar.pythonanywhere.com/api"
// const BASE_URL = "http://localhost:8000/api"   // ← local dev

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
})


// ─────────────────────────────────────────────────────────────────────────────
// CSRF HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/** Read the csrftoken cookie Django sets. */
function getCsrfToken() {
  const match = document.cookie.match(/csrftoken=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : ""
}

/**
 * Hit the lightweight /auth/csrf/ endpoint which forces Django to write
 * the csrftoken cookie onto this origin, then return the token value.
 * We await this before every mutating request so the token is always fresh.
 */
async function ensureCsrfToken() {
  // If we already have the cookie there is nothing to do
  const existing = getCsrfToken()
  if (existing) return existing

  // Fetch the cookie — use plain fetch so we don't trigger our own interceptor
  await fetch(`${BASE_URL}/auth/csrf/`, {
    method: "GET",
    credentials: "include",   // include so the cookie is actually stored
  })

  // Give the browser one tick to write the cookie
  await new Promise((resolve) => setTimeout(resolve, 50))

  return getCsrfToken()
}


// ─────────────────────────────────────────────────────────────────────────────
// REQUEST INTERCEPTOR
// For every POST / PUT / PATCH / DELETE:
//   1. Make sure the csrftoken cookie exists (fetch it if not)
//   2. Attach it as X-CSRFToken header
// ─────────────────────────────────────────────────────────────────────────────
const SAFE_METHODS = ["get", "head", "options", "trace"]

api.interceptors.request.use(async (config) => {
  if (!SAFE_METHODS.includes(config.method)) {
    const token = await ensureCsrfToken()

    if (!token) {
      console.error("[api] Could not obtain CSRF token — request will likely fail with 403.")
    }

    config.headers["X-CSRFToken"] = token
  }

  return config
})


// ─────────────────────────────────────────────────────────────────────────────
// RESPONSE INTERCEPTOR — log auth errors clearly in devtools
// ─────────────────────────────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      console.warn("[api] 401 Unauthorized — session expired or cookie was blocked.")
    }
    if (status === 403) {
      console.warn("[api] 403 Forbidden — CSRF token missing or invalid.")
      console.warn("[api] csrftoken cookie value at time of failure:", getCsrfToken())
    }

    return Promise.reject(error)
  }
)


export default api