import { Link } from 'react-router-dom'
import { getSellers } from '../api.js'
import { LoadError, Loading, SellerCard } from '../ui.jsx'
import useApi from '../useApi.js'

export default function Showcase() {
  const { data, error, loading, reload } = useApi(getSellers)
  const sellers = data || []

  return (
    <section className="block" id="etalase">
      <div className="wrap">
        <div className="shead shead-row">
          <h2>Kenalan dengan penjual di komplek kita</h2>
          <Link className="text-link" to="/etalase">
            Lihat semua penjual
          </Link>
        </div>
        {loading ? (
          <Loading />
        ) : error ? (
          <LoadError error={error} onRetry={reload} />
        ) : sellers.length ? (
          <div className="grid">
            {sellers.slice(0, 4).map((s) => (
              <SellerCard key={s.id} seller={s} />
            ))}
          </div>
        ) : (
          <p className="lead">Belum ada penjual.</p>
        )}
      </div>
    </section>
  )
}
