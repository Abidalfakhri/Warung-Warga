import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data.js'
import { submitRegistration } from '../api.js'
import { SubHeader } from '../ui.jsx'
import useTitle from '../useTitle.js'

const empty = { nama: '', wa: '', usaha: '', blok: '', jenis: categories[0], cerita: '', setuju: false }
const clean = (v) => v.replace(/[\s-]/g, '')

function validate(f) {
  const e = {}
  if (!f.nama.trim()) e.nama = 'Nama lengkap wajib diisi.'
  if (!/^(\+62|62|0)8\d{7,12}$/.test(clean(f.wa))) e.wa = 'Masukkan nomor WhatsApp yang benar, contoh 0812 3456 7890.'
  if (!f.usaha.trim()) e.usaha = 'Nama usaha wajib diisi.'
  if (!f.blok.trim()) e.blok = 'Blok dan nomor rumah wajib diisi.'
  if (!f.setuju) e.setuju = 'Centang persetujuan agar pendaftaran bisa dikirim.'
  return e
}

export default function Register() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  useTitle('Gabung jadi penjual')

  const set = (k, v) => setF({ ...f, [k]: v })

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(f)
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus('loading')
    try {
      await submitRegistration({ ...f, wa: clean(f.wa) })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="page slim">
        <SubHeader title="Gabung jadi penjual" />
        <main className="pad" role="status">
          <h2 className="name">Pendaftaran terkirim</h2>
          <p className="story">Terima kasih, {f.nama}. Pengelola akan menghubungi lewat WhatsApp untuk membantu menyusun profil usahamu.</p>
          <Link className="btn btn-primary" to="/">Kembali ke Beranda</Link>
        </main>
      </div>
    )
  }

  const field = (id, label, props = {}) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={f[id]} onChange={(e) => set(id, e.target.value)} aria-invalid={!!errors[id]} {...props} />
      {errors[id] && <p className="err">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="page slim">
      <SubHeader title="Gabung jadi penjual" />
      <main className="pad">
        <h2 className="name">Daftarkan usaha rumahanmu</h2>
        <p className="muted gap">Gratis, tanpa komisi, dan tanpa syarat legalitas. Pengelola akan menghubungi lewat WhatsApp untuk membantu menyusun profil.</p>

        <form onSubmit={submit} noValidate>
          {field('nama', 'Nama lengkap', { placeholder: 'Contoh: Rina Wati', autoComplete: 'name' })}
          {field('wa', 'Nomor WhatsApp', { placeholder: '08xx xxxx xxxx', type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
          {field('usaha', 'Nama usaha', { placeholder: 'Contoh: Keripik Bu Rina' })}
          {field('blok', 'Blok / No. rumah', { placeholder: 'A / 12' })}

          <div className="field">
            <span className="lbl">Jenis produk</span>
            <div className="row row-wrap" role="group" aria-label="Jenis produk">
              {categories.map((c) => (
                <button type="button" key={c} aria-pressed={f.jenis === c} className={`chip ${f.jenis === c ? 'on' : ''}`} onClick={() => set('jenis', c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="cerita">Cerita singkat usaha</label>
            <textarea id="cerita" rows="4" placeholder="Sejak kapan berjualan, apa produk andalan" value={f.cerita} onChange={(e) => set('cerita', e.target.value)} />
          </div>

          <div className="field">
            <label className="check">
              <input type="checkbox" checked={f.setuju} onChange={(e) => set('setuju', e.target.checked)} />
              <span>Saya bersedia foto dan cerita usaha saya ditampilkan di web</span>
            </label>
            {errors.setuju && <p className="err">{errors.setuju}</p>}
          </div>

          {status === 'error' && <p className="err gap">Pendaftaran belum terkirim. Periksa koneksi lalu coba lagi.</p>}
          <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Mengirim...' : 'Kirim pendaftaran'}
          </button>
        </form>
      </main>
    </div>
  )
}
