import { principles } from '../content.js'
import SectionHead from './SectionHead.jsx'

export default function Principles() {
  return (
    <section className="block block-white" id="prinsip">
      <div className="wrap">
        <SectionHead title="Lima prinsip yang kami pegang" lead="Program ini memuat foto, cerita, dan data warga, jadi aturannya ditetapkan sejak awal." />
        <dl className="principles">
          {principles.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
