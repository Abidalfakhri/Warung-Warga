import { faqs } from '../content.js'
import { ChevronIcon } from '../icons.jsx'
import SectionHead from './SectionHead.jsx'

export default function Faq() {
  return (
    <section className="block" id="faq">
      <div className="wrap faq-wrap">
        <SectionHead title="Pertanyaan yang sering muncul" />
        <div className="faq">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronIcon />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
