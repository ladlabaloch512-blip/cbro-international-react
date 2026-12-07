import { useState } from 'react'
import { saveMessage } from '../utils/navigate.js'
import { useSettings } from '../utils/api.js'

const ABOUT_DEFAULTS = {
  business_name: 'CBRO INTERNATIONAL',
  address: 'New Muslim Town, Kotly Behram, Sialkot, Pakistan',
  website: 'cbrointl.com',
  email: 'Info@cbrointl.com',
  whatsapp_number: '+92 333 3728888',
  whatsapp_link: 'https://wa.me/923333728888',
  about_intro: 'Premium dental instruments designed for medical precision and lifelong durability.',
  about_image: 'assets/img/workshop.jpg',
  about_note: 'Send us your instrument requirements and our team will reply with a quotation.',
  standard_1_title: 'Fine Materials',
  standard_1_text: 'Premium medical-grade steel.',
  standard_2_title: 'Master Craftsmanship',
  standard_2_text: 'Expertly hand-finished.',
  standard_3_title: 'Rigorous Testing',
  standard_3_text: 'Inspected for absolute performance.',
  standard_4_title: 'Global Trust',
  standard_4_text: 'Relied on by dental professionals.',
}

export default function About() {
  const settings = useSettings(ABOUT_DEFAULTS)
  const STANDARDS = [1, 2, 3, 4].map((i) => ({
    n: `0${i}`,
    title: settings[`standard_${i}_title`],
    text: settings[`standard_${i}_text`],
  }))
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
            <p>{settings.about_intro}</p>
          </div>
          <div className="about-band-photo reveal">
            <div className="double-frame">
              <img
                src={settings.about_image}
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
            <div className="standard-card" key={standard.n} data-reveal>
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
                  saveMessage(form, 'about')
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
            <h3>{settings.business_name}</h3>
            <p className="details-line">{settings.website}</p>
            <p className="details-line">{settings.address}</p>
            <p className="details-line">{settings.email}</p>
            <p className="details-line">
              <a href={settings.whatsapp_link} target="_blank" rel="noreferrer">
                WhatsApp: {settings.whatsapp_number}
              </a>
            </p>
            <p className="details-note">{settings.about_note}</p>
          </aside>
        </div>
      </section>
    </main>
  )
}
