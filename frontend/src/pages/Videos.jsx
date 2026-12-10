import { useState } from 'react'
import { Link } from 'react-router-dom'
import { videos } from '../data.js'
import { PlayIcon } from '../icons.jsx'
import { SubHeader } from '../ui.jsx'
import useTitle from '../useTitle.js'

export default function Videos() {
  const [active, setActive] = useState(videos[0])
  useTitle('Video edukasi')
  const duration = (v) => `${v.dur || '[Durasi]'} · YouTube`

  return (
    <div className="page mid">
      <SubHeader title="Video edukasi" back="/tentang" />
      <main className="pad">
        <h2 className="name">Belajar usaha lewat video</h2>
        <p className="muted gap">Video singkat untuk penjual Warung Warga. Diunggah di YouTube dan bisa ditonton kapan saja.</p>

        <div className="vgrid">
          <div>
            <div className="player">
              {active.yt ? (
                <iframe src={`https://www.youtube.com/embed/${active.yt}`} title={active.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
              ) : (
                <>
                  <span className="play" aria-hidden="true">
                    <PlayIcon size={22} />
                  </span>
                  <small>[Pemutar video YouTube]</small>
                </>
              )}
            </div>
            <p className="vtitle">{active.title}</p>
            <small className="muted">{duration(active)}</small>
          </div>

          <div>
            <h3 className="sec vlist-title">Semua video</h3>
            {videos.map((v) => (
              <button key={v.id} className={`vrow ${active.id === v.id ? 'on' : ''}`} aria-pressed={active.id === v.id} onClick={() => setActive(v)}>
                <span className="vthumb">[Video]</span>
                <span>
                  <b>{v.title}</b>
                  <small>{duration(v)}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>
      <div className="bottombar">
        <Link className="btn btn-primary" to="/daftar">
          Gabung jadi penjual
        </Link>
      </div>
    </div>
  )
}
