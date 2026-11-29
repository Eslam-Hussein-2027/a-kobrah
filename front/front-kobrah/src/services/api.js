// Thin wrapper around fetch for the Laravel API (back/backend/routes/api.php).
const API_BASE = `${(import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')}/api`

/** `code` is 'network' | 'tooMany' | 'validation' | 'generic'; the UI shows it in the current language. */
export class ApiError extends Error {
  constructor(code, status, errors = {}) {
    super(code)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.errors = errors
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      signal,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('network', 0)
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    if (response.status === 429) throw new ApiError('tooMany', 429)
    if (response.status === 422) throw new ApiError('validation', 422, data?.errors ?? {})
    throw new ApiError('generic', response.status)
  }

  return data
}

export const api = {
  getSite: (options) => request('/site', options),
  getProducts: (options) => request('/products', options),
  getSectors: (options) => request('/sectors', options),
  getForms: (options) => request('/forms', options),
  sendContactMessage: (payload) => request('/contact', { method: 'POST', body: payload }),
}
