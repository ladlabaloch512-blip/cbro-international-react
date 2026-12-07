import { useState } from 'react'
import { useBasket } from '../context/BasketContext.jsx'
import { navigate } from '../utils/navigate.js'

export default function ProductCard({ product, index = 0 }) {
  const { add } = useBasket()
  const [added, setAdded] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article
      className="card reveal"
      style={{ transitionDelay: `${(index % 12) * 45}ms` }}
      onClick={() => navigate('product/' + product.id)}
    >
      <div className="card-img">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        ) : (
          <div className="img-fallback">CBRO</div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <span className="card-tag">{product.category}</span>
        <button className={`card-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
          {added ? 'ADDED' : 'ENQUIRE'}
        </button>
      </div>
    </article>
  )
}
