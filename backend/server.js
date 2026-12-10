import './env.js'
import crypto from 'node:crypto'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import express from 'express'
import { load, save } from './db.js'
import { parse, productSpec, registrationSpec, sellerSpec, slug, uniqueId } from './validate.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const port = Number(process.env.PORT) || 4000
const adminKey = process.env.ADMIN_KEY || ''

const digest = (s) => crypto.createHash('sha256').update(s).digest()

function admin(req, res, next) {
  if (!adminKey) return res.status(503).json({ error: 'ADMIN_KEY belum diatur di server' })
  const given = String(req.get('x-admin-key') || '')
  if (!crypto.timingSafeEqual(digest(given), digest(adminKey))) return res.status(401).json({ error: 'Kunci admin salah' })
  next()
}

const hits = new Map()

function limit(req, res, next) {
  const now = Date.now()
  const recent = (hits.get(req.ip) || []).filter((t) => now - t < 3600000)
  if (recent.length >= 10) return res.status(429).json({ error: 'Terlalu banyak percobaan, coba lagi nanti' })
  recent.push(now)
  hits.set(req.ip, recent)
  next()
}

const notFound = (res) => res.status(404).json({ error: 'Data tidak ditemukan' })
const invalid = (res, details) => res.status(400).json({ error: 'Data tidak valid', details })

const api = express.Router()

api.use(async (req, res, next) => {
  req.db = await load()
  next()
})

api.get('/health', (req, res) => res.json({ ok: true }))
api.get('/admin/check', admin, (req, res) => res.json({ ok: true }))

api.get('/sellers', (req, res) => res.json(req.db.sellers))

api.get('/sellers/:id', (req, res) => {
  const seller = req.db.sellers.find((s) => s.id === req.params.id)
  if (!seller) return notFound(res)
  res.json({ ...seller, products: req.db.products.filter((p) => p.sellerId === seller.id) })
})

api.get('/products', (req, res) => res.json(req.db.products))

api.get('/products/:id', (req, res) => {
  const product = req.db.products.find((p) => p.id === req.params.id)
  const seller = product && req.db.sellers.find((s) => s.id === product.sellerId)
  if (!product || !seller) return notFound(res)
  res.json({ ...product, seller })
})

api.get('/featured', (req, res) => {
  const { sellers, products } = req.db
  const product = products.find((p) => sellers.some((s) => s.id === p.sellerId))
  if (!product) return res.json(null)
  res.json({ product, seller: sellers.find((s) => s.id === product.sellerId) })
})

api.post('/sellers', admin, async (req, res) => {
  const { data, errors } = parse(sellerSpec, req.body)
  if (errors) return invalid(res, errors)
  const seller = { id: uniqueId(req.db.sellers, slug(data.name)), ...data }
  req.db.sellers.push(seller)
  await save(req.db)
  res.status(201).json(seller)
})

api.put('/sellers/:id', admin, async (req, res) => {
  const seller = req.db.sellers.find((s) => s.id === req.params.id)
  if (!seller) return notFound(res)
  const { data, errors } = parse(sellerSpec, req.body, true)
  if (errors) return invalid(res, errors)
  Object.assign(seller, data)
  await save(req.db)
  res.json(seller)
})

api.delete('/sellers/:id', admin, async (req, res) => {
  const d = req.db
  if (!d.sellers.some((s) => s.id === req.params.id)) return notFound(res)
  d.sellers = d.sellers.filter((s) => s.id !== req.params.id)
  d.products = d.products.filter((p) => p.sellerId !== req.params.id)
  await save(req.db)
  res.status(204).end()
})

function productErrors(d, data) {
  if (data.sellerId && !d.sellers.some((s) => s.id === data.sellerId)) return { sellerId: 'penjual tidak ditemukan' }
  return null
}

api.post('/products', admin, async (req, res) => {
  const { data, errors } = parse(productSpec, req.body)
  const bad = errors || productErrors(req.db, data)
  if (bad) return invalid(res, bad)
  const product = { id: uniqueId(req.db.products, slug(data.name)), ...data }
  req.db.products.push(product)
  await save(req.db)
  res.status(201).json(product)
})

api.put('/products/:id', admin, async (req, res) => {
  const product = req.db.products.find((p) => p.id === req.params.id)
  if (!product) return notFound(res)
  const { data, errors } = parse(productSpec, req.body, true)
  const bad = errors || productErrors(req.db, data)
  if (bad) return invalid(res, bad)
  Object.assign(product, data)
  await save(req.db)
  res.json(product)
})

api.delete('/products/:id', admin, async (req, res) => {
  const d = req.db
  if (!d.products.some((p) => p.id === req.params.id)) return notFound(res)
  d.products = d.products.filter((p) => p.id !== req.params.id)
  await save(req.db)
  res.status(204).end()
})

api.post('/registrations', limit, async (req, res) => {
  const { data, errors } = parse(registrationSpec, req.body)
  const bad = errors || (req.body?.setuju === true ? null : { setuju: 'persetujuan wajib dicentang' })
  if (bad) return invalid(res, bad)
  req.db.registrations.push({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...data })
  await save(req.db)
  res.status(201).json({ ok: true })
})

api.get('/registrations', admin, (req, res) => res.json(req.db.registrations))

api.delete('/registrations/:id', admin, async (req, res) => {
  const d = req.db
  if (!d.registrations.some((r) => r.id === req.params.id)) return notFound(res)
  d.registrations = d.registrations.filter((r) => r.id !== req.params.id)
  await save(req.db)
  res.status(204).end()
})

api.use((req, res) => notFound(res))

const app = express()
app.disable('x-powered-by')
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY))
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(express.json({ limit: '50kb' }))
app.use('/api', api)

const dist = path.join(here, '..', 'frontend', 'dist')
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next()
    res.sendFile(path.join(dist, 'index.html'))
  })
}

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON tidak valid' })
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Data terlalu besar' })
  console.error(err)
  res.status(500).json({ error: 'Terjadi kesalahan di server' })
})

if (!process.env.VERCEL) {
  await load()
  const server = app.listen(port, () => {
    console.log(`Berjalan di http://localhost:${port}`)
    console.log(`Halaman admin: http://localhost:${port}/admin`)
    if (!adminKey) console.log('ADMIN_KEY belum diatur, fitur admin nonaktif')
  })

  server.on('error', (err) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${port} sudah dipakai program lain. Ganti PORT di file .env` : err)
    process.exit(1)
  })
}

export default app
