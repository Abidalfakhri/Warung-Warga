import { Link } from 'react-router-dom'
import { videos } from '../data.js'
import { SubHeader } from '../ui.jsx'
import useTitle from '../useTitle.js'

export default function About() {
  useTitle('Tentang program')
  return (
    <div className="page narrow">
      <SubHeader title="Tentang program" />
      <main>
        <section className="hero">
          <h2>Bukan sekadar tempat jualan</h2>
          <p>Warung Warga mendampingi usaha mikro rumahan di satu komplek yang belum siap masuk platform besar, lewat video edukasi dan etalase bersama.</p>
        </section>
        <section className="pad">
          <h3 className="sec">Video edukasi di YouTube</h3>
          <p className="muted gap">Video singkat untuk penjual, bisa ditonton kapan saja.</p>
          <ul className="list">
            {videos.map((v) => (
              <li key={v.id}>
                <b>{v.title}</b>
                <small>{v.desc}</small>
              </li>
            ))}
          </ul>
          <h3 className="sec mt">Saling bantu antar penjual</h3>
          <p className="story">Pesanan besar, misalnya untuk arisan atau hajatan, bisa dibagi bersama beberapa penjual sehingga hasilnya merata.</p>
        </section>
      </main>
      <div className="bottombar">
        <Link className="btn btn-outline" to="/video">
          Lihat video edukasi
        </Link>
        <Link className="btn btn-primary" to="/daftar">
          Gabung jadi penjual
        </Link>
      </div>
    </div>
  )
}
