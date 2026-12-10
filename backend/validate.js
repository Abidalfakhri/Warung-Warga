export const categories = ['Makanan', 'Minuman', 'Jajanan', 'Kerajinan']

export function normalizePhone(value) {
  const s = String(value ?? '').replace(/[\s-]/g, '')
  if (s.startsWith('+62')) return s.slice(1)
  if (s.startsWith('0')) return `62${s.slice(1)}`
  return s
}

export const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'item'

export function uniqueId(list, base) {
  let id = base
  let n = 2
  while (list.some((x) => x.id === id)) id = `${base}-${n++}`
  return id
}

export const sellerSpec = {
  name: { req: true, max: 80 },
  business: { req: true, max: 80 },
  tagline: { max: 120 },
  address: { req: true, max: 80 },
  category: { req: true, type: 'category' },
  phone: { req: true, type: 'phone' },
  story: { max: 1000 },
  photo: { max: 500, type: 'url' },
  cover: { max: 500, type: 'url' },
  avatar: { max: 500, type: 'url' }
}

export const productSpec = {
  sellerId: { req: true, max: 80 },
  name: { req: true, max: 80 },
  price: { req: true, type: 'price' },
  desc: { max: 600 },
  photo: { max: 500, type: 'url' }
}

export const registrationSpec = {
  nama: { req: true, max: 80 },
  wa: { req: true, type: 'phone' },
  usaha: { req: true, max: 80 },
  blok: { req: true, max: 40 },
  jenis: { req: true, type: 'category' },
  cerita: { max: 1000 }
}

function check(rule, raw) {
  const type = rule.type || 'text'
  if (type === 'price') {
    const n = Number(raw)
    if (raw === '' || raw == null || !Number.isInteger(n) || n < 0 || n > 100000000) return { error: 'harus bilangan bulat 0 atau lebih' }
    return { value: n }
  }
  const s = typeof raw === 'string' ? raw.trim() : ''
  if (!s) return rule.req ? { error: 'wajib diisi' } : { value: '' }
  if (rule.max && s.length > rule.max) return { error: `maksimal ${rule.max} karakter` }
  if (type === 'category' && !categories.includes(s)) return { error: 'kategori tidak dikenal' }
  if (type === 'phone') {
    const phone = normalizePhone(s)
    return /^628\d{7,12}$/.test(phone) ? { value: phone } : { error: 'nomor WhatsApp tidak valid' }
  }
  if (type === 'url' && !/^(https?:\/\/|\/)\S+$/.test(s)) return { error: 'harus berupa tautan http(s) atau path' }
  return { value: s }
}

export function parse(spec, body, partial = false) {
  const input = body && typeof body === 'object' ? body : {}
  const data = {}
  const errors = {}
  for (const [key, rule] of Object.entries(spec)) {
    if (partial && !(key in input)) continue
    const result = check(rule, input[key])
    if (result.error) errors[key] = result.error
    else data[key] = result.value
  }
  return { data, errors: Object.keys(errors).length ? errors : null }
}
