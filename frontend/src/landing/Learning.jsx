import { Link } from 'react-router-dom'
import { videos } from '../data.js'
import { PlayIcon } from '../icons.jsx'

export default function Learning() {
  return (
    <section className="block block-white" id="video">
      <div className="wrap split split-rev">
        <div className="split-intro">
          <h2>Belajar usaha lewat video, kapan saja</h2>
          <p>Penjual tidak perlu datang ke pelatihan tatap muka. Video singkat di YouTube bisa ditonton dan diputar ulang sesuai waktu luang.</p>
          <div className="actions">
            <Link className="btn btn-primary" to="/video">
              Lihat video edukasi
            </Link>
          </div>
        </div>
        <ul className="rows rows-compact">
          {videos.map((v) => (
            <li key={v.id}>
              <span className="play-dot">
                <PlayIcon size={16} />
              </span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
