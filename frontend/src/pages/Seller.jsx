import { Link, useParams } from 'react-router-dom'
import { initial, rupiah, waLink } from '../data.js'
import { getSeller } from '../api.js'
import { NotFound, PageState, Photo, SubHeader } from '../ui.jsx'
import { WaIcon } from '../icons.jsx'
import useApi from '../useApi.js'
import useTitle from '../useTitle.js'

export default function Seller() {
  const { id } = useParams()
  const { data: seller, error, loading, reload } = useApi(() => getSeller(id), [id])
  useTitle(seller?.name)
  if (loading || (error && error.status !== 404)) return <PageState title="Profil Penjual" back="/etalase" error={error} onRetry={reload} />
  if (!seller) return <NotFound />
  const items = seller.products
  const chat = waLink(seller.phone, `Halo ${seller.name}, saya warga komplek dan ingin bertanya tentang produk Anda di Warung Warga.`)

  return (
    <div className="page narrow">
      <SubHeader title="Profil Penjual" back="/etalase" />
      <main>
        <Photo label="Foto sampul dapur / usaha" alt={`Tempat usaha ${seller.name}`} src={seller.cover} className="cover" />
        <div className="avatar">{seller.avatar ? <img src={seller.avatar} alt={seller.name} /> : <span>{initial(seller.name)}</span>}</div>
        <div className="pad-x">
          <h2 className="name">{seller.name}</h2>
          <p className="muted">
            {seller.tagline} · {seller.address}
          </p>
          <h3 className="sub">Cerita {seller.name}</h3>
          <p className="story">{seller.story}</p>
          <a className="btn btn-primary" href={chat} target="_blank" rel="noopener noreferrer">
            <WaIcon /> Chat via WhatsApp
          </a>
          <h3 className="sec mt">Produk</h3>
          <div className="grid">
            {items.map((p) => (
              <Link key={p.id} to={`/produk/${p.id}`} className="card">
                <Photo label="Foto produk" alt={p.name} src={p.photo} />
                <div className="body">
                  <b>{p.name}</b>
                  <small className="price-s">{rupiah(p.price)}</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
