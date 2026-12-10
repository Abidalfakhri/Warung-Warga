import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seed } from './seed.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const file = process.env.DB_FILE || path.join(here, 'data', 'db.json')
const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
const redisKey = process.env.DB_KEY || 'warung-warga'

let cached
let queue = Promise.resolve()

const normalize = (d) => ({
  sellers: d.sellers ?? [],
  products: d.products ?? [],
  registrations: d.registrations ?? []
})

async function redis(command) {
  const res = await fetch(redisUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command)
  })
  const json = await res.json()
  if (!res.ok || json.error) throw new Error(json.error || 'Redis gagal')
  return json.result
}

async function writeFile(d) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  const tmp = `${file}.tmp`
  await fs.writeFile(tmp, JSON.stringify(d, null, 2))
  await fs.rename(tmp, file)
}

export async function load() {
  if (redisUrl) {
    const raw = await redis(['GET', redisKey])
    if (raw) return normalize(JSON.parse(raw))
    await redis(['SET', redisKey, JSON.stringify(seed), 'NX'])
    return normalize(JSON.parse(await redis(['GET', redisKey])))
  }
  if (process.env.VERCEL) throw new Error('Penyimpanan belum terhubung: pasang Upstash Redis di project Vercel ini')
  if (!cached) {
    try {
      cached = normalize(JSON.parse(await fs.readFile(file, 'utf8')))
    } catch (err) {
      if (err.code !== 'ENOENT') throw err
      cached = normalize(structuredClone(seed))
      await writeFile(cached)
    }
  }
  return cached
}

export function save(d) {
  if (redisUrl) return redis(['SET', redisKey, JSON.stringify(d)])
  queue = queue.catch(() => {}).then(() => writeFile(d))
  return queue
}
