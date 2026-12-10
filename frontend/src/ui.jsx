import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { BackIcon, CloseIcon, MenuIcon } from './icons.jsx'

const links = [
  ['/etalase', 'Etalase'],
  ['/tentang', 'Tentang program'],
  ['/video', 'Video edukasi']
]

export function Photo({ label, alt, src, className = '' }) {
  return (
    <div className={`photo ${className}`}>
      {src ? <img src={src} alt={alt || label} loading="lazy" /> : <span>[{label}]</span>}
    </div>
  )
}

function NavLinks({ className, id }) {
  return (
    <nav id={id} className={className} aria-label="Menu utama">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to}>
          {label}
        </NavLink>
      ))}
      <Link className="nav-cta" to="/daftar">
        Gabung jadi penjual
      </Link>
    </nav>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="head">
      <Link className="logo" to="/">
        Warung Warga
      </Link>
      <NavLinks className="nav desk" />
      <button className="icon-btn mob" onClick={() => setOpen(!open)} aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} aria-controls="menu-mobile">
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      {open && <NavLinks id="menu-mobile" className="menu mob" />}
    </header>
  )
}

export function SubHeader({ title, back = '/' }) {
  const nav = useNavigate()
  const goBack = () => (window.history.state && window.history.state.idx > 0 ? nav(-1) : nav(back))
  return (
    <header className="subhead">
      <Link className="logo desk" to="/">
        Warung Warga
      </Link>
      <button className="icon-btn" onClick={goBack} aria-label="Kembali">
        <BackIcon />
      </button>
      <h1>{title}</h1>
      <NavLinks className="nav desk" />
    </header>
  )
}

export function SellerCard({ seller }) {
  return (
    <Link to={`/penjual/${seller.id}`} className="card">
      <Photo label="Foto produk" alt={`${seller.business} dari ${seller.name}`} src={seller.photo} />
      <div className="body">
        <b>{seller.name}</b>
        <small>{seller.business}</small>
        <small>{seller.address}</small>
      </div>
    </Link>
  )
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <p className="foot-logo">Warung Warga</p>
          <p>Program pemberdayaan usaha mikro warga. Tanpa komisi.</p>
          <Link className="foot-join" to="/daftar">
            Punya usaha rumahan? Gabung jadi penjual
          </Link>
        </div>
        <nav aria-label="Jelajahi">
          <ul>
            {links.map(([to, label]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="foot-credit">Proyek Etika Profesi, Kelompok 11</p>
      </div>
    </footer>
  )
}

export function NotFound() {
  return (
    <div className="page slim">
      <SubHeader title="Tidak ditemukan" />
      <main className="pad">
        <p className="lead">Halaman yang kamu cari tidak ada.</p>
        <Link className="btn btn-primary" to="/">
          Kembali ke Beranda
        </Link>
      </main>
    </div>
  )
}

export function Loading() {
  return (
    <p className="state" role="status">
      Memuat...
    </p>
  )
}

export function LoadError({ error, onRetry }) {
  return (
    <div className="state" role="alert">
      <p>{error.message}</p>
      <button className="btn btn-outline btn-sm" onClick={onRetry}>
        Coba lagi
      </button>
    </div>
  )
}

export function PageState({ title, back, error, onRetry }) {
  return (
    <div className="page slim">
      <SubHeader title={title} back={back} />
      <main className="pad">{error ? <LoadError error={error} onRetry={onRetry} /> : <Loading />}</main>
    </div>
  )
}
