import { useState } from 'react'
import { useBasket } from '../context/BasketContext.jsx'
import { navigate } from '../utils/navigate.js'

export default function ProductCard({ product }) {
  const { add } = useBasket()
  const [added, setAdded] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="card reveal" onClick={() => navigate('product/' + product.id)}>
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
          {added ? 'Added to Enquiry' : 'ADD TO ENQUIRY'}
        </button>
      </div>
    </article>
  )
}
