import { navigate } from '../utils/navigate.js'

const FOOTER_LINKS = [
  { label: 'Home', route: '' },
  { label: 'Catalog', route: 'catalog' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="lattice" aria-hidden="true" />
      <div className="footer-main">
        <div className="footer-brand">
          <img className="footer-logo" src="assets/img/logo.png" alt="CBRO INTERNATIONAL logo" />
          <p className="footer-line">CBRO INTERNATIONAL • cbrointl.com • Sialkot, Pakistan</p>
        </div>
        <nav className="footer-nav">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={'#/' + link.route}
              onClick={(e) => {
                e.preventDefault()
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
              navigate('basket')
            }}
          >
            Enquiry Basket
          </a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© CBRO INTERNATIONAL. All Rights Reserved.</span>
        <span className="credit">
          {'Designed & Developed by '}
          <a href="https://abizglobalservices.com" target="_blank" rel="noreferrer">
            <strong>Abiz Global Services</strong>
          </a>
        </span>
      </div>
    </footer>
  )
}
