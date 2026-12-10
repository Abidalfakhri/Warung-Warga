import { Link } from 'react-router-dom'
import { KOMPLEK, initial, orderMessage, rupiah } from '../data.js'
import { getFeatured } from '../api.js'
import useApi from '../useApi.js'
import { perks } from '../content.js'
import { CheckIcon, WaIcon } from '../icons.jsx'

const size = 'Kemasan kecil'

export default function Hero() {
  const { data } = useApi(getFeatured)
  const product = data?.product
  const seller = data?.seller

  return (
    <section className="lhero">
      <div className="wrap lhero-grid">
        <div>
          <h1>Belanja dari tetangga sendiri</h1>
          <p className="lhero-lead">
            Etalase bersama usaha rumahan warga Komplek {KOMPLEK}. Pesan langsung lewat WhatsApp, seluruh hasil penjualan kembali ke penjual.
          </p>
          <div className="actions">
            <Link className="btn btn-yellow" to="/etalase">
              Lihat etalase
            </Link>
            <Link className="btn btn-ghost" to="/daftar">
              Gabung jadi penjual
            </Link>
          </div>
          <ul className="ticks">
            {perks.map((perk) => (
              <li key={perk}>
                <CheckIcon size={18} />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {product && seller && (
          <div className="demo" role="img" aria-label={`Contoh pesan WhatsApp untuk ${product.name} dari ${seller.name} yang terisi otomatis`}>
            <div className="demo-seller">
              <span className="mini-avatar">{initial(seller.name)}</span>
              <div>
                <b>{seller.name}</b>
                <small>{seller.address}</small>
              </div>
            </div>
            <div className="demo-item">
              <b>{product.name}</b>
              <span className="demo-price">{rupiah(product.price)}</span>
              <div className="tags">
                <span className="tag on">{size}</span>
                <span className="tag">Kemasan besar</span>
                <span className="tag">Jumlah 1</span>
              </div>
            </div>
            <span className="btn btn-primary demo-btn">
              <WaIcon /> Pesan via WhatsApp
            </span>
            <div className="chat">
              <p className="bubble">
                {orderMessage(seller, product, size, 1)}
                <time>08.15</time>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
