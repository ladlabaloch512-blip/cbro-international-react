import { useMemo, useState } from 'react'
import { useBasket } from '../context/BasketContext.jsx'
import { useProducts } from '../utils/api.js'
import { navigate } from '../utils/navigate.js'

// Description cleanup, reproduced exactly from the original bundle (function `Xp`).
function cleanDescription(text, fallback) {
  if (!text) return fallback
  let result = text.replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim()
  if (result.length > 340) {
    const cut = result.slice(0, 340)
    result = cut.slice(0, cut.lastIndexOf(' ')) + '…'
  } else if (!/[.!?…]$/.test(result)) {
    const lastSentence = result.lastIndexOf('. ')
    if (lastSentence > result.length * 0.5) {
      result = result.slice(0, lastSentence + 1)
    }
  }
  return result
}

export default function ProductDetail({ id }) {
  const products = useProducts()
  const product = products.find((p) => p.id === id) || products[0]
  const { add } = useBasket()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState(null)

  const related = useMemo(() => {
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id,
    )
    const others = products.filter((p) => p.category !== product.category && p.id !== product.id)
    return [...sameCategory, ...others].slice(0, 3)
  }, [product])

  const description = cleanDescription(
    product.description,
    'Precision-crafted dental instrument manufactured in Sialkot, Pakistan from surgical-grade stainless steel for reliable, long-lasting clinical performance.',
  )

  const specs = [
    ['Material', 'Surgical-Grade Stainless Steel'],
    ['Type', product.type || 'Dental Instrument'],
    ['Category', product.category],
    ['Origin', 'Sialkot, Pakistan'],
    ['Full Specifications', 'Confirmed with your quotation'],
  ]

  return (
    <main className="wrap page detail-page">
      <p className="breadcrumb">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            navigate('')
          }}
        >
          Home
        </a>
        {' / '}
        <a
          href="#/catalog"
          onClick={(e) => {
            e.preventDefault()
            navigate('catalog')
          }}
        >
          Catalog
        </a>
        {' / '}
        {product.category}
      </p>
      <div className="detail-layout">
        <div className="detail-left reveal">
          <div className="double-frame detail-frame">
            <div
              className="detail-photo"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setZoomOrigin({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                })
              }}
              onMouseLeave={() => setZoomOrigin(null)}
            >
              <img
                key={product.id}
                src={product.image}
                alt={product.name}
                style={
                  zoomOrigin
                    ? {
                        transform: 'scale(2.1)',
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      }
                    : undefined
                }
              />
              <span className="zoom-hint">Hover to zoom</span>
            </div>
          </div>
          <div className="lattice detail-lattice" aria-hidden="true" />
        </div>
        <div className="detail-info reveal">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-desc">{description}</p>
          <div className="spec-list">
            {specs.map(([key, value]) => (
              <div className="spec-row" key={key}>
                <span className="spec-k">{key}</span>
                <span className="spec-dots" aria-hidden="true" />
                <span className="spec-v">{value}</span>
              </div>
            ))}
          </div>
          <div className="detail-actions">
            <div className="qty-stepper">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button
              className="btn-cobalt add-big"
              onClick={() => {
                add(product, qty)
                setAdded(true)
                setTimeout(() => setAdded(false), 2200)
              }}
            >
              {added ? 'ADDED TO BASKET' : 'ADD TO ENQUIRY BASKET'}
            </button>
          </div>
          {added && (
            <button className="view-basket" onClick={() => navigate('basket')}>
              View Enquiry Basket →
            </button>
          )}
        </div>
      </div>
      <section className="complete-set reveal">
        <h2 className="section-title">Complete the Set</h2>
        <div className="set-grid">
          {related.map((item) => (
            <article
              key={item.id}
              className="set-card"
              data-reveal
              onClick={() => {
                setQty(1)
                setAdded(false)
                navigate('product/' + item.id)
              }}
            >
              <div className="set-img">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <h4>{item.name}</h4>
              <span className="set-add">View Instrument</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
