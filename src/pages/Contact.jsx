import { useState } from 'react'
import { saveMessage } from '../utils/navigate.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <main className="wrap page contact-page">
      <div className="catalog-head reveal">
        <h1 className="serif-title">Contact Us</h1>
        <div className="title-ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <p className="contact-intro">
          Tell us which instruments you need, and our team in Sialkot will reply with a quotation.
        </p>
      </div>
      <div className="contact-split reveal">
        <div className="form-card">
          <h2>Get in Touch</h2>
          {sent ? (
            <div className="success-box">
              <strong>Message Sent!</strong>
              <p>Thank you for contacting CBRO INTERNATIONAL. Our team will reply shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                saveMessage(form)
                setSent(true)
                setForm({ name: '', company: '', email: '', message: '' })
              }}
            >
              <label>
                Your Name
                <input required value={form.name} onChange={update('name')} autoComplete="name" />
              </label>
              <label>
                Company Name
                <input value={form.company} onChange={update('company')} autoComplete="organization" />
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
                Your Message
                <textarea required rows="5" value={form.message} onChange={update('message')} />
              </label>
              <button type="submit" className="btn-cobalt wide">
                SEND ENQUIRY
              </button>
            </form>
          )}
        </div>
        <aside className="details-panel">
          <div className="logo-plate">
            <img src="assets/img/logo.png" alt="CBRO INTERNATIONAL logo" />
          </div>
          <h3>CBRO INTERNATIONAL</h3>
          <p className="details-label">Location</p>
          <p className="details-line">New Muslim Town, Kotly Behram, Sialkot, Pakistan</p>
          <p className="details-label">Website</p>
          <p className="details-line">cbrointl.com</p>
          <p className="details-label">Email</p>
          <p className="details-line">Info@cbrointl.com</p>
          <p className="details-label">WhatsApp</p>
          <p className="details-line">
            <a href="https://wa.me/923333728888" target="_blank" rel="noreferrer">
              +92 333 3728888
            </a>
          </p>
          <p className="details-note">
            For instrument enquiries, add products to the Enquiry Basket and send one combined
            request, or write to us through this form.
          </p>
        </aside>
      </div>
    </main>
  )
}
