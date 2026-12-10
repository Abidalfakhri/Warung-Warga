import { useState } from 'react'
import { Link } from 'react-router-dom'
import { roles } from '../content.js'

export default function HowItWorks() {
  const [role, setRole] = useState(roles[0])

  return (
    <section className="block block-tint" id="cara-kerja">
      <div className="wrap split">
        <div className="split-intro">
          <h2>Cara kerja Warung Warga</h2>
          <p>Pilih perananmu untuk melihat alurnya.</p>
          <div className="toggle" role="group" aria-label="Pilih peran">
            {roles.map((r) => (
              <button key={r.id} type="button" className="toggle-btn" aria-pressed={role.id === r.id} onClick={() => setRole(r)}>
                {r.label}
              </button>
            ))}
          </div>
          <div className="actions">
            <Link className="btn btn-primary" to={role.to}>
              {role.cta}
            </Link>
          </div>
        </div>
        <ol className="timeline" key={role.id}>
          {role.steps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-n">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
