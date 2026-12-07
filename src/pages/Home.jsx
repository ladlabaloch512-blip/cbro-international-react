import ProductCard from '../components/ProductCard.jsx'
import { navigate } from '../utils/navigate.js'
import { useProducts, useSettings } from '../utils/api.js'

const HOME_DEFAULTS = {
  hero_title: 'THE PINNACLE OF PRECISION IN DENTAL INSTRUMENTATION',
  hero_text:
    'Manufactured in Sialkot, Pakistan, CBRO INTERNATIONAL crafts world-class dental instruments designed for uncompromising accuracy and lifetimes of use.',
  hero_image: 'assets/img/hero.jpg',
  featured_title: 'Selected Instruments',
}

const CATEGORIES = [
  {
    title: 'Diagnostic Instruments',
    cat: 'Dental Mirrors',
    desc: 'Dental explorers, probes, and mirrors.',
    icon: (
      <>
        <circle cx="9" cy="9" r="5.2" />
        <path d="M6.4 6.6a3.6 3.6 0 0 1 2.6-1.1" />
        <path d="M12.8 12.8 20 20" />
      </>
    ),
  },
  {
    title: 'Surgical & Extraction',
    cat: 'Extraction Forceps',
    desc: 'Premium forceps, elevators, and retractors.',
    icon: <path d="M7 3c.6 4.8 1.6 7.6 3 9.4L8.6 21M17 3c-.6 4.8-1.6 7.6-3 9.4L15.4 21M10 12.4h4" />,
  },
  {
    title: 'Restorative & Cosmetic',
    cat: 'Filling & Plastic Instruments',
    desc: 'Instruments for fillings, shaping, and bonding.',
    icon: <path d="M12 3v4M9.5 7h5l-.7 4h-3.6L9.5 7ZM10.6 11 10 21M13.4 11 14 21" />,
  },
  {
    title: 'Periodontal Tools',
    cat: 'Periodontal',
    desc: 'High-grade scalers and curettes.',
    icon: <path d="M9 21c4.5-3.2 6.4-6.8 6.6-11.2L17.5 4M15.6 9.8c1.8.3 3-.4 3.9-1.9" />,
  },
]

function firstInCategory(products, category) {
  return products.find((p) => p.category === category && p.image)
}

// Render the admin-editable hero title. The word PRECISION (any case) keeps
// the original design's italic <em> treatment; any other title renders as
// plain text in the same H1.
function renderHeroTitle(title) {
  const match = /\bprecision\b/i.exec(title)
  if (!match) return title
  const before = title.slice(0, match.index)
  const word = match[0]
  const after = title.slice(match.index + word.length)
  return (
    <>
      {before}
      <em>{word}</em>
      {after}
    </>
  )
}

// Selected Instruments row (always 4 cards): products marked Featured in the
// admin panel come first, in catalog order; any remaining slots are filled
// with the original first-in-category picks, skipping duplicates.
function selectFeatured(products) {
  const picks = [
    firstInCategory(products, 'Extraction Forceps'),
    firstInCategory(products, 'Dental Mirrors'),
    firstInCategory(products, 'Orthodontic'),
    firstInCategory(products, 'Periodontal'),
  ]
  const seen = new Set()
  const selected = []
  for (const product of [...products.filter((p) => p.isFeatured), ...picks]) {
    if (product && !seen.has(product.id)) {
      seen.add(product.id)
      selected.push(product)
      if (selected.length === 4) break
    }
  }
  return selected
}

export default function Home() {
  const products = useProducts()
  const settings = useSettings(HOME_DEFAULTS)
  const FEATURED = selectFeatured(products)
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-text reveal">
          <h1>{renderHeroTitle(settings.hero_title)}</h1>
          <p className="hero-body">{settings.hero_text}</p>
          <div className="hero-btns">
            <button className="btn-cobalt" onClick={() => navigate('catalog')}>
              Explore the Catalog
            </button>
            <button className="link-underline" onClick={() => navigate('contact')}>
              Request Consultation
            </button>
          </div>
        </div>
        <div className="hero-frame reveal">
          <div className="double-frame">
            <img src={settings.hero_image} alt="Precision dental instruments on porcelain blue" />
          </div>
        </div>
      </section>
      <section className="porcelain-band">
        <div className="wrap cat-grid">
          {CATEGORIES.map((entry, index) => (
            <button
              key={entry.title}
              className="cat-card reveal"
              style={{ transitionDelay: `${index * 70}ms` }}
              onClick={() => navigate('catalog', null, { cat: entry.cat })}
            >
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {entry.icon}
              </svg>
              <span className="cat-title">{entry.title}</span>
              <span className="cat-desc">{entry.desc}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="wrap featured reveal">
        <h2 className="section-title">{settings.featured_title}</h2>
        <div className="title-ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <div className="product-grid home-grid">
          {FEATURED.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>
    </main>
  )
}
