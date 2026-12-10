import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../api.js'
import { categories, rupiah } from '../data.js'
import { LoadError, Loading, SubHeader } from '../ui.jsx'
import useApi from '../useApi.js'
import useTitle from '../useTitle.js'

const storageKey = 'ww-admin-key'

const emptySeller = { name: '', business: '', tagline: '', address: '', category: categories[0], phone: '', story: '', photo: '', cover: '', avatar: '' }
const emptyProduct = (sellerId) => ({ sellerId, name: '', price: '', desc: '', photo: '' })

const sellerFields = [
  ['name', 'Nama penjual', 'text'],
  ['business', 'Nama usaha', 'text'],
  ['tagline', 'Tagline', 'text'],
  ['address', 'Blok / No. rumah', 'text'],
  ['category', 'Kategori', 'category'],
  ['phone', 'Nomor WhatsApp', 'tel'],
  ['story', 'Cerita usaha', 'area'],
  ['photo', 'Tautan foto usaha', 'text'],
  ['cover', 'Tautan foto sampul', 'text'],
  ['avatar', 'Tautan foto profil', 'text']
]

const productFields = [
  ['sellerId', 'Penjual', 'seller'],
  ['name', 'Nama produk', 'text'],
  ['price', 'Harga (Rp)', 'number'],
  ['desc', 'Deskripsi', 'area'],
  ['photo', 'Tautan foto produk', 'text']
]

function Login({ onLogin }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (ev) => {
    ev.preventDefault()
    setBusy(true)
    setError('')
    try {
      await adminApi(value).check()
      sessionStorage.setItem(storageKey, value)
      onLogin(value)
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }

  return (
    <div className="page slim">
      <SubHeader title="Admin" />
      <main className="pad">
        <h2 className="name">Masuk admin</h2>
        <p className="muted gap">Masukkan kunci admin yang diatur di server.</p>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="admin-key">Kunci admin</label>
            <input id="admin-key" type="password" autoComplete="current-password" value={value} onChange={(e) => setValue(e.target.value)} />
            {error && <p className="err">{error}</p>}
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy || !value}>
            {busy ? 'Memeriksa...' : 'Masuk'}
          </button>
        </form>
      </main>
    </div>
  )
}

function Form({ title, fields, value, onChange, sellers, onSubmit, onCancel, busy, errors, notice }) {
  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <h3 className="sec">{title}</h3>
      {fields.map(([key, label, type]) => {
        const id = `f-${key}`
        const props = { id, value: value[key] ?? '', onChange: (e) => onChange({ ...value, [key]: e.target.value }), 'aria-invalid': !!errors[key] }
        return (
          <div className="field" key={key}>
            <label htmlFor={id}>{label}</label>
            {type === 'area' ? (
              <textarea rows="4" {...props} />
            ) : type === 'category' ? (
              <select {...props}>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            ) : type === 'seller' ? (
              <select {...props}>
                {sellers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.business})
                  </option>
                ))}
              </select>
            ) : (
              <input type={type} inputMode={type === 'number' ? 'numeric' : undefined} {...props} />
            )}
            {errors[key] && <p className="err">{errors[key]}</p>}
          </div>
        )
      })}
      {notice && <p className="err gap">{notice}</p>}
      <div className="admin-actions">
        <button className="btn btn-primary btn-sm" type="submit" disabled={busy}>
          {busy ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button className="btn btn-outline btn-sm" type="button" onClick={onCancel}>
          Batal
        </button>
      </div>
    </form>
  )
}

function Panel({ adminKey, onLogout }) {
  const api = useMemo(() => adminApi(adminKey), [adminKey])
  const sellers = useApi(() => api.list('sellers'), [api])
  const products = useApi(() => api.list('products'), [api])
  const registrations = useApi(() => api.list('registrations'), [api])
  const [tab, setTab] = useState('sellers')
  const [form, setForm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (registrations.error?.status === 401) onLogout()
  }, [registrations.error])

  const refresh = () => {
    sellers.reload()
    products.reload()
    registrations.reload()
  }

  const fail = (e) => {
    if (e.status === 401) return onLogout()
    setErrors(e.details || {})
    setNotice(e.message)
  }

  const open = (kind, value) => {
    setErrors({})
    setNotice('')
    setForm({ kind, value })
  }

  const save = async (ev) => {
    ev.preventDefault()
    setBusy(true)
    setErrors({})
    setNotice('')
    try {
      await api.save(form.kind, form.value)
      setForm(null)
      refresh()
    } catch (e) {
      fail(e)
    }
    setBusy(false)
  }

  const remove = async (kind, item, message) => {
    if (!window.confirm(message)) return
    try {
      await api.remove(kind, item.id)
      refresh()
    } catch (e) {
      fail(e)
    }
  }

  const sellerList = sellers.data || []
  const productList = products.data || []
  const registrationList = registrations.data || []
  const sellerName = (id) => sellerList.find((s) => s.id === id)?.name || id

  const switchTab = (t) => {
    setTab(t)
    setForm(null)
    setNotice('')
  }

  const fromRegistration = (r) => {
    setTab('sellers')
    open('sellers', { ...emptySeller, name: r.nama, business: r.usaha, address: r.blok, category: r.jenis, phone: r.wa, story: r.cerita })
  }

  const loading = sellers.loading || products.loading || registrations.loading
  const error = sellers.error || products.error || registrations.error

  return (
    <div className="page mid">
      <SubHeader title="Admin" back="/" />
      <main>
        <div className="chips" role="group" aria-label="Bagian admin">
          {[
            ['sellers', `Penjual (${sellerList.length})`],
            ['products', `Produk (${productList.length})`],
            ['registrations', `Pendaftar (${registrationList.length})`]
          ].map(([key, label]) => (
            <button key={key} className={`chip ${tab === key ? 'on' : ''}`} aria-pressed={tab === key} onClick={() => switchTab(key)}>
              {label}
            </button>
          ))}
          <button className="chip" onClick={onLogout}>
            Keluar
          </button>
        </div>

        <section className="pad-x admin-body">
          {notice && !form && <p className="err gap">{notice}</p>}
          {loading ? (
            <Loading />
          ) : error && error.status !== 401 ? (
            <LoadError error={error} onRetry={refresh} />
          ) : form ? (
            <Form
              title={form.value.id ? 'Ubah data' : 'Tambah data'}
              fields={form.kind === 'sellers' ? sellerFields : productFields}
              value={form.value}
              onChange={(value) => setForm({ ...form, value })}
              sellers={sellerList}
              onSubmit={save}
              onCancel={() => setForm(null)}
              busy={busy}
              errors={errors}
              notice={notice}
            />
          ) : tab === 'sellers' ? (
            <>
              <button className="btn btn-primary btn-sm" onClick={() => open('sellers', { ...emptySeller })}>
                Tambah penjual
              </button>
              <ul className="admin-list">
                {sellerList.map((s) => (
                  <li key={s.id}>
                    <div>
                      <b>{s.name}</b>
                      <small>
                        {s.business} · {s.category} · {s.phone}
                      </small>
                      <Link className="text-link" to={`/penjual/${s.id}`}>
                        Lihat halaman
                      </Link>
                    </div>
                    <div className="admin-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => open('sellers', { ...s })}>
                        Ubah
                      </button>
                      <button className="btn btn-outline btn-sm btn-danger" onClick={() => remove('sellers', s, `Hapus ${s.name} beserta semua produknya?`)}>
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : tab === 'products' ? (
            <>
              {sellerList.length ? (
                <button className="btn btn-primary btn-sm" onClick={() => open('products', emptyProduct(sellerList[0].id))}>
                  Tambah produk
                </button>
              ) : (
                <p className="lead">Tambahkan penjual dulu sebelum menambah produk.</p>
              )}
              <ul className="admin-list">
                {productList.map((p) => (
                  <li key={p.id}>
                    <div>
                      <b>{p.name}</b>
                      <small>
                        {rupiah(p.price)} · {sellerName(p.sellerId)}
                      </small>
                      <Link className="text-link" to={`/produk/${p.id}`}>
                        Lihat halaman
                      </Link>
                    </div>
                    <div className="admin-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => open('products', { ...p })}>
                        Ubah
                      </button>
                      <button className="btn btn-outline btn-sm btn-danger" onClick={() => remove('products', p, `Hapus produk ${p.name}?`)}>
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {!registrationList.length && <p className="lead">Belum ada pendaftar.</p>}
              <ul className="admin-list">
                {registrationList.map((r) => (
                  <li key={r.id}>
                    <div>
                      <b>
                        {r.usaha} ({r.nama})
                      </b>
                      <small>
                        {r.jenis} · {r.blok} · {r.wa}
                      </small>
                      {r.cerita && <small>{r.cerita}</small>}
                    </div>
                    <div className="admin-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => fromRegistration(r)}>
                        Jadikan penjual
                      </button>
                      <button className="btn btn-outline btn-sm btn-danger" onClick={() => remove('registrations', r, `Hapus pendaftaran ${r.usaha}?`)}>
                        Hapus
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </main>
    </div>
  )
}

export default function Admin() {
  const [key, setKey] = useState(() => sessionStorage.getItem(storageKey) || '')
  useTitle('Admin')

  const logout = () => {
    sessionStorage.removeItem(storageKey)
    setKey('')
  }

  return key ? <Panel adminKey={key} onLogout={logout} /> : <Login onLogin={setKey} />
}
