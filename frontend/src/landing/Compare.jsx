import { compareRows } from '../content.js'
import SectionHead from './SectionHead.jsx'

export default function Compare() {
  return (
    <section className="block" id="pembeda">
      <div className="wrap">
        <SectionHead title="Apa bedanya dengan platform besar" />
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Aspek</th>
              <th scope="col">Platform besar</th>
              <th scope="col">Warung Warga</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([aspect, big, ours]) => (
              <tr key={aspect}>
                <th scope="row">{aspect}</th>
                <td data-label="Platform besar">{big}</td>
                <td data-label="Warung Warga">{ours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
