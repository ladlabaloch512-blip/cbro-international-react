import { useState } from 'react'
import { saveMessage } from '../utils/navigate.js'

const STANDARDS = [
  { n: '01', title: 'Fine Materials', text: 'Premium medical-grade steel.' },
  { n: '02', title: 'Master Craftsmanship', text: 'Expertly hand-finished.' },
  { n: '03', title: 'Rigorous Testing', text: 'Inspected for absolute performance.' },
  { n: '04', title: 'Global Trust', text: 'Relied on by dental professionals.' },
]

export default function About() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <main>
      <div className="lattice" aria-hidden="true" />
      <section className="about-band">
        <div className="wrap about-band-inner">
          <div className="about-band-text reveal">
            <h1>
              Crafted in Sialkot.
              <br />
              Trusted Everywhere.
            </h1>
            <p>Premium dental instruments designed for medical precision and lifelong durability.</p>
          </div>
          <div className="about-band-photo reveal">
            <div className="double-frame">
              <img
                src="assets/img/workshop.jpg"
                alt="Craftsman hand-finishing a dental instrument in Sialkot"
              />
            </div>
          </div>
        </div>
      </section>
      <div className="lattice" aria-hidden="true" />
      <section className="wrap heritage reveal">
        <h2 className="section-title">Our Heritage</h2>
        <div className="heritage-cols">
          <p>
            <span className="drop-cap">F</span>or generations, the artisans of Sialkot have forged
            instruments that carry the city’s name into clinics around the world. CBRO
            INTERNATIONAL stands within that tradition: a manufacturer devoted to dental
            instruments alone, where every explorer, forceps and mirror begins as raw surgical
            steel and is shaped, ground and finished by hand.
          </p>
          <div>
            <p>
              Each instrument is individually inspected before it leaves our workshop, so the
              balance, grip and finish a clinician feels are the result of deliberate, unhurried
              workmanship rather than chance.
            </p>
            <p>
              From single instruments to complete procedure sets, we work directly with
              distributors, clinics and institutions, preparing every quotation individually and
              confirming full specifications before production.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap standards reveal" id="quality">
        <h2 className="section-title">The Standards of Excellence</h2>
        <div className="standards-grid">
          {STANDARDS.map((standard) => (
            <div className="standard-card" key={standard.n}>
              <div className="lattice card-lattice" aria-hidden="true" />
              <span className="standard-n">{standard.n}</span>
              <h3>{standard.title}</h3>
              <p>{standard.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap about-contact reveal">
        <div className="contact-split">
          <div className="form-card">
            <h2>Get in Touch</h2>
            {sent ? (
              <div className="success-box">
                <strong>Message Sent!</strong>
                <p>
                  Thank you for contacting CBRO INTERNATIONAL. Our team will reply shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  saveMessage(form)
                  setSent(true)
                  setForm({ name: '', email: '', message: '' })
                }}
              >
                <label>
                  Name
                  <input required value={form.name} onChange={update('name')} autoComplete="name" />
                </label>
                <label>
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                  />
                </label>
                <label>
                  Message
                  <textarea required rows="4" value={form.message} onChange={update('message')} />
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
            <p className="details-line">cbrointl.com</p>
            <p className="details-line">New Muslim Town, Kotly Behram, Sialkot, Pakistan</p>
            <p className="details-line">Info@cbrointl.com</p>
            <p className="details-line">
              <a href="https://wa.me/923333728888" target="_blank" rel="noreferrer">
                WhatsApp: +92 333 3728888
              </a>
            </p>
            <p className="details-note">
              Send us your instrument requirements and our team will reply with a quotation.
            </p>
          </aside>
        </div>
      </section>
    </main>
  )
}
