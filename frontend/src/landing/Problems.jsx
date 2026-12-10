import { problems } from '../content.js'
import { CheckIcon } from '../icons.jsx'
import SectionHead from './SectionHead.jsx'

export default function Problems() {
  return (
    <section className="block" id="masalah">
      <div className="wrap">
        <SectionHead
          title="Usaha rumahan sering tidak muat di platform besar"
          lead="Banyak ibu rumah tangga berjualan dari rumah, tetapi belum siap masuk GoFood atau Shopee. Warung Warga dibuat untuk menjawab empat hambatan berikut."
        />
        <ul className="pairs">
          {problems.map((p) => (
            <li key={p.title} className="pair">
              <div className="pair-problem">
                <h3>{p.title}</h3>
                <p>{p.condition}</p>
              </div>
              <div className="pair-solution">
                <CheckIcon size={20} />
                <p>
                  <span className="sr-only">Solusi: </span>
                  {p.solution}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
