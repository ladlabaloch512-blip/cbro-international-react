import { useEffect, useState } from 'react'
import { useBasket } from '../context/BasketContext.jsx'
import { navigate } from '../utils/navigate.js'

export function BasketIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
      <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Home', route: '' },
  { label: 'Catalog', route: 'catalog' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
]

export default function Header({ route }) {
  const { count } = useBasket()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // Animation round 2: header gains its shadow / slight shrink on scroll.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="header-inner">
          <button className="hamburger" aria-label="Open menu" onClick={() => setOpen(true)}>
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <a
            className="brand"
            href="#/"
            onClick={(e) => {
              e.preventDefault()
              navigate('')
            }}
          >
            <img className="brand-logo" src="assets/img/logo.png" alt="CBRO INTERNATIONAL logo" />
            <span className="brand-lines">
              <strong>CBRO INTERNATIONAL</strong>
              <small>cbrointl.com • Sialkot, Pakistan</small>
            </span>
          </a>
          <nav className="main-nav">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={'#/' + link.route}
                className={route === link.route ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(link.route)
                }}
              >
                {link.label}
              </a>
            ))}
            <button className="basket-btn" onClick={() => navigate('basket')}>
              <BasketIcon size={17} />
              {' Enquiry Basket'}
              {count > 0 && (
                <span className="basket-count-pop" key={count}>
                  {` (${count})`}
                </span>
              )}
            </button>
          </nav>
        </div>
        <div className="lattice" aria-hidden="true" />
      </header>
      <div className={`drawer-overlay ${open ? 'show' : ''}`} onClick={close} />
      <aside className={`drawer ${open ? 'show' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <img className="drawer-logo" src="assets/img/logo.png" alt="CBRO INTERNATIONAL logo" />
          <button aria-label="Close menu" onClick={close}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={'#/' + link.route}
            onClick={(e) => {
              e.preventDefault()
              close()
              navigate(link.route)
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#/basket"
          onClick={(e) => {
            e.preventDefault()
            close()
            navigate('basket')
          }}
        >
          Enquiry Basket{count > 0 ? ` (${count})` : ''}
        </a>
        <p className="drawer-foot">
          CBRO INTERNATIONAL
          <br />
          cbrointl.com • Sialkot, Pakistan
        </p>
      </aside>
    </>
  )
}
