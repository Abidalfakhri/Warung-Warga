const base = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

async function request(path, { method = 'GET', body, key } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (key) headers['x-admin-key'] = key
  let res
  try {
    res = await fetch(`${base}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
  } catch {
    throw new ApiError('Tidak bisa terhubung ke server', 0)
  }
  if (res.status === 204) return null
  const json = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(json?.error || 'Permintaan gagal', res.status, json?.details)
  return json
}

const enc = encodeURIComponent

export const getSellers = () => request('/sellers')
export const getSeller = (id) => request(`/sellers/${enc(id)}`)
export const getProduct = (id) => request(`/products/${enc(id)}`)
export const getFeatured = () => request('/featured')
export const submitRegistration = (data) => request('/registrations', { method: 'POST', body: data })

export const adminApi = (key) => ({
  check: () => request('/admin/check', { key }),
  list: (kind) => request(`/${kind}`, { key }),
  save: (kind, item) =>
    item.id
      ? request(`/${kind}/${enc(item.id)}`, { method: 'PUT', body: item, key })
      : request(`/${kind}`, { method: 'POST', body: item, key }),
  remove: (kind, id) => request(`/${kind}/${enc(id)}`, { method: 'DELETE', key })
})
