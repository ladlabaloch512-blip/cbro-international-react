import { useMemo, useState } from 'react'
import products from '../data/products.json'
import ProductCard from '../components/ProductCard.jsx'

const CATEGORIES = [...new Set(products.map((p) => p.category))].sort()
const PAGE_SIZE = 24

export default function Catalog() {
  const initialCategory = (() => {
    try {
      return JSON.parse(sessionStorage.getItem('cb16-route-params') || '{}').cat || 'All'
    } catch {
      return 'All'
    }
  })()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || (p.name + ' ' + p.category + ' ' + (p.type || '')).toLowerCase().includes(q)),
    )
  }, [query, category])

  return (
    <main className="wrap page catalog-page">
      <div className="catalog-head reveal">
        <h1 className="serif-title">The Collection</h1>
        <div className="title-ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <form className="searchbar" onSubmit={(e) => e.preventDefault()}>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setVisible(PAGE_SIZE)
            }}
            placeholder="Search"
            aria-label="Search products"
          />
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
        </form>
        <div className="cat-pills">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat)
                setVisible(PAGE_SIZE)
              }}
            >
              {cat === 'All' ? 'ALL INSTRUMENTS' : cat}
            </button>
          ))}
        </div>
      </div>
      <p className="showing">
        Showing {Math.min(visible, filtered.length)} of {filtered.length} instruments
      </p>
      {filtered.length === 0 ? (
        <div className="no-results">
          <h3>No instruments found</h3>
          <p>Try a different search term or category.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.slice(0, visible).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      {visible < filtered.length && (
        <div className="load-more">
          <button className="btn-cobalt" onClick={() => setVisible(visible + PAGE_SIZE)}>
            Load More Instruments
          </button>
        </div>
      )}
    </main>
  )
}
