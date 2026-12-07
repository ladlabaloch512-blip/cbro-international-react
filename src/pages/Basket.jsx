import { useState } from 'react'
import { useBasket } from '../context/BasketContext.jsx'
import { navigate } from '../utils/navigate.js'
import { postEnquiry } from '../utils/api.js'

export default function Basket() {
  const { items, setQty, remove, clear } = useBasket()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const enquiry = {
      date: new Date().toISOString(),
      ...form,
      items: items.map((item) => ({ id: item.id, name: item.name, qty: item.qty })),
    }
    try {
      const existing = JSON.parse(localStorage.getItem('cb16-enquiries') || '[]')
      localStorage.setItem('cb16-enquiries', JSON.stringify([...existing, enquiry]))
    } catch {
      // original silently ignores storage errors
    }
    // Send to the PHP backend when available; success UI is unchanged either way.
    postEnquiry(enquiry)
    setSent(true)
    clear()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="wrap page basket-page">
      <div className="basket-title-wrap reveal">
        <span className="corner-orn" aria-hidden="true" />
        <h1 className="serif-title basket-title">Your Enquiry Basket</h1>
        <p className="basket-sub">
          Review your selected instruments and request one combined quotation. No prices are
          shown; every quotation is prepared individually.
        </p>
      </div>
      {sent && (
        <div className="success-box">
          <strong>Enquiry Sent Successfully!</strong>
          <p>
            Thank you{form.name ? `, ${form.name}` : ''}. Your enquiry has been noted and our team
            will reply with a quotation.
          </p>
        </div>
      )}
      <div className="basket-layout">
        <section className="basket-items reveal">
          {items.length === 0 && !sent && (
            <div className="empty-basket">
              <p>Your enquiry basket is empty.</p>
              <button className="btn-cobalt" onClick={() => navigate('catalog')}>
                Browse the Catalog
              </button>
            </div>
          )}
          {items.map((item) => (
            <div className="basket-row" key={item.id} data-reveal>
              <div className="basket-thumb">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="basket-row-main">
                <div className="basket-row-top">
                  <div>
                    <h3>{item.name}</h3>
                    <p className="basket-cat">{item.category}</p>
                  </div>
                </div>
                <div className="basket-row-bottom">
                  <div className="qty-stepper">
                    <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease">
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase">
                      +
                    </button>
                  </div>
                  <button className="remove-link" onClick={() => remove(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length > 0 && (
            <p className="basket-count">
              {items.length} instrument{items.length !== 1 ? 's' : ''} selected for quotation
            </p>
          )}
        </section>
        <aside className="quote-panel reveal">
          <h2>Request a Quote</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Full Name
              <input required value={form.name} onChange={update('name')} autoComplete="name" />
            </label>
            <label>
              Email Address
              <input
                required
                type="email"
                value={form.email}
                onChange={update('email')}
                autoComplete="email"
              />
            </label>
            <label>
              Company / Institution
              <input value={form.company} onChange={update('company')} autoComplete="organization" />
            </label>
            <label>
              Message / Instrument Specifications
              <textarea rows="4" value={form.message} onChange={update('message')} />
            </label>
            <button
              type="submit"
              className={`submit-btn${sent ? ' sent-pulse' : ''}`}
              disabled={items.length === 0 && !sent}
            >
              SUBMIT ENQUIRY
            </button>
            <p className="quote-note">Our team will reply with a quotation.</p>
          </form>
        </aside>
      </div>
    </main>
  )
}
