import { useEffect, useMemo, useRef, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { useProducts } from '../utils/api.js'

const PAGE_SIZE = 24

export default function Catalog() {
  const products = useProducts()
  const CATEGORIES = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products])
  const COUNTS = useMemo(
    () =>
      products.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1
        return acc
      }, {}),
    [products],
  )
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
  const [catOpen, setCatOpen] = useState(false)
  const catRef = useRef(null)

  useEffect(() => {
    const onDoc = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setCatOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const chooseCategory = (cat) => {
    setCategory(cat)
    setVisible(PAGE_SIZE)
    setCatOpen(false)
  }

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
        <div className="cat-organizer" ref={catRef}>
          <button
            className={`cat-pill ${category === 'All' ? 'active' : ''}`}
            onClick={() => chooseCategory('All')}
          >
            ALL INSTRUMENTS
            <span className="cat-count">{products.length}</span>
          </button>
          <div className="cat-select-wrap">
            <button
              className={`cat-select-btn ${catOpen ? 'open' : ''} ${category !== 'All' ? 'has-value' : ''}`}
              onClick={() => setCatOpen(!catOpen)}
              aria-expanded={catOpen}
              aria-haspopup="true"
            >
              <span>{category === 'All' ? 'Browse by Category' : category}</span>
              <svg
                className="cat-chevron"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {catOpen && (
              <div className="cat-panel" role="menu">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`cat-option ${category === cat ? 'active' : ''}`}
                    onClick={() => chooseCategory(cat)}
                  >
                    <span className="cat-option-name">{cat}</span>
                    <span className="cat-count">{COUNTS[cat]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {category !== 'All' && (
            <button className="cat-clear" onClick={() => chooseCategory('All')}>
              Clear filter
            </button>
          )}
        </div>
      </div>
      <p className="showing" data-reveal>
        Showing {Math.min(visible, filtered.length)} of {filtered.length} instruments
      </p>
      {filtered.length === 0 ? (
        <div className="no-results">
          <h3>No instruments found</h3>
          <p>Try a different search term or category.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.slice(0, visible).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
      {visible < filtered.length && (
        <div className="load-more" data-reveal>
          <button className="btn-cobalt" onClick={() => setVisible(visible + PAGE_SIZE)}>
            Load More Instruments
          </button>
        </div>
      )}
    </main>
  )
}
