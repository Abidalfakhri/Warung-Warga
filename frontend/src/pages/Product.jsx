import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { initial, orderMessage, rupiah, waLink } from '../data.js'
import { getProduct } from '../api.js'
import { NotFound, PageState, Photo, SubHeader } from '../ui.jsx'
import { MinusIcon, PlusIcon, WaIcon } from '../icons.jsx'
import useApi from '../useApi.js'
import useTitle from '../useTitle.js'

const sizes = ['Kemasan kecil', 'Kemasan besar']

export default function Product() {
  const { id } = useParams()
  const [size, setSize] = useState(sizes[0])
  const [qty, setQty] = useState(1)
  const { data: product, error, loading, reload } = useApi(() => getProduct(id), [id])
  const seller = product?.seller
  useTitle(product?.name)
  if (loading || (error && error.status !== 404)) return <PageState title="Detail Produk" back="/etalase" error={error} onRetry={reload} />
  if (!product || !seller) return <NotFound />

  const message = orderMessage(seller, product, size, qty)

  return (
    <div className="page mid">
      <SubHeader title="Detail Produk" back={`/penjual/${seller.id}`} />
      <main className="product">
        <Photo label="Foto produk" alt={product.name} src={product.photo} className="hero-photo" />
        <div className="pad-x info">
          <h2 className="name">{product.name}</h2>
          <p className="price">{rupiah(product.price)}</p>
          <Link to={`/penjual/${seller.id}`} className="seller-link">
            <span className="mini-avatar">{initial(seller.name)}</span>
            <span>
              <b>{seller.name}</b> · {seller.address}
            </span>
          </Link>
          <p className="story">{product.desc}</p>

          <div className="row" role="group" aria-label="Pilihan kemasan">
            {sizes.map((s) => (
              <button key={s} aria-pressed={size === s} className={`chip ${size === s ? 'on' : ''}`} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>

          <div className="row qty">
            <span>Jumlah</span>
            <button className="round" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Kurangi jumlah">
              <MinusIcon />
            </button>
            <b aria-live="polite">{qty}</b>
            <button className="round" onClick={() => setQty(qty + 1)} aria-label="Tambah jumlah">
              <PlusIcon />
            </button>
          </div>

          <div className="preview">
            <small>Pesan yang akan terkirim</small>
            <p>{message}</p>
          </div>
        </div>
      </main>
      <div className="bottombar">
        <a className="btn btn-primary" href={waLink(seller.phone, message)} target="_blank" rel="noopener noreferrer">
          <WaIcon /> Pesan via WhatsApp
        </a>
      </div>
    </div>
  )
}
