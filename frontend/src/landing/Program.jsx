import { Link } from 'react-router-dom'
import { components } from '../content.js'

export default function Program() {
  return (
    <section className="block block-white" id="program">
      <div className="wrap">
        <div className="split">
          <div className="split-intro">
            <h2>Tiga hal yang kami jalankan di komplek</h2>
            <p>Program dimulai dari satu komplek agar dampaknya mudah diukur, yaitu dari jumlah usaha yang terbantu, jumlah pesanan, dan kenaikan omzet.</p>
            <Link className="text-link" to="/tentang">
              Baca tentang program
            </Link>
          </div>
          <ul className="rows">
            {components.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link className="text-link" to={c.to}>
                  {c.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="note">
          <h3>Saling bantu antar penjual</h3>
          <p>Pesanan besar, misalnya untuk arisan atau hajatan, bisa dibagi ke beberapa penjual sehingga hasilnya merata.</p>
        </aside>
      </div>
    </section>
  )
}
