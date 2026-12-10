import { useRef, useState } from 'react'
import { categories, KOMPLEK } from '../data.js'
import { getSellers } from '../api.js'
import { LoadError, Loading, SellerCard, SiteFooter, SiteHeader } from '../ui.jsx'
import useApi from '../useApi.js'
import useTitle from '../useTitle.js'

const steps = [
  'Pilih penjual dan produk dari etalase',
  'Tekan tombol Pesan, WhatsApp terbuka dengan pesan siap kirim',
  'Sepakati pengambilan atau pengantaran langsung dengan penjual'
]

export default function Home() {
  const [cat, setCat] = useState('Semua')
  const [all, setAll] = useState(false)
  const listRef = useRef(null)
  const { data, error, loading, reload } = useApi(getSellers)
  useTitle('Etalase')

  const sellers = data || []
  const filtered = cat === 'Semua' ? sellers : sellers.filter((s) => s.category === cat)
  const shown = all ? filtered : filtered.slice(0, 4)

  const showAll = () => {
    setAll(true)
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <SiteHeader />
      <main>
        <section className="hero">
          <h1>Belanja dari tetangga sendiri</h1>
          <p>Etalase bersama warga Komplek {KOMPLEK}. Pesan langsung lewat WhatsApp. Tanpa komisi, seluruh hasil penjualan kembali ke penjual.</p>
          <button className="btn btn-yellow" onClick={showAll}>
            Lihat semua penjual
          </button>
        </section>

        <div className="chips" role="group" aria-label="Kategori">
          {['Semua', ...categories].map((c) => (
            <button key={c} aria-pressed={cat === c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <section className="pad-x anchor" ref={listRef}>
          <h2 className="sec">Penjual di komplek kita</h2>
          {loading ? (
            <Loading />
          ) : error ? (
            <LoadError error={error} onRetry={reload} />
          ) : (
            <>
              {shown.length ? (
                <div className="grid">
                  {shown.map((s) => (
                    <SellerCard key={s.id} seller={s} />
                  ))}
                </div>
              ) : (
                <p className="lead">Belum ada penjual di kategori ini.</p>
              )}
              {!all && filtered.length > 4 && (
                <button className="btn btn-outline mt" onClick={() => setAll(true)}>
                  Lihat semua penjual
                </button>
              )}
            </>
          )}
        </section>

        <section className="pad">
          <h2 className="sec">Cara memesan</h2>
          <ol className="steps">
            {steps.map((t, i) => (
              <li key={t}>
                <b>{i + 1}</b>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
