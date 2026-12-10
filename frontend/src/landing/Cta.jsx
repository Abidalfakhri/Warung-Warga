import { Link } from 'react-router-dom'

export default function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>Punya usaha rumahan di komplek ini?</h2>
          <p>Daftar gratis tanpa syarat legalitas. Pengelola akan menghubungi lewat WhatsApp untuk membantu menyusun profil usahamu.</p>
        </div>
        <div className="actions">
          <Link className="btn btn-yellow" to="/daftar">
            Gabung jadi penjual
          </Link>
          <Link className="btn btn-ghost" to="/etalase">
            Lihat etalase
          </Link>
        </div>
      </div>
    </section>
  )
}
