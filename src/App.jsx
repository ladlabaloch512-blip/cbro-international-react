import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Basket from './pages/Basket.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { useLiveSeo } from './utils/api.js'
import { useRevealOnScroll } from './utils/reveal.js'

// Defaults match the static index.html head exactly; the settings API
// (admin SEO page) overrides them at runtime when it is reachable.
const SEO_DEFAULTS = {
  site_title: 'CBRO INTERNATIONAL | Dental Instruments Manufacturer, Sialkot, Pakistan',
  meta_description:
    'CBRO INTERNATIONAL - Dental Instruments Manufacturer in Sialkot, Pakistan. Precision dental instruments catalog and enquiry.',
}

// Route parsing, reproduced from the original bundle (function `Qo`).
function getRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const [route] = hash.split('?')
  return route
}

export default function App() {
  useLiveSeo(SEO_DEFAULTS)
  const [route, setRoute] = useState(getRoute())
  // Round-2 scroll reveal for [data-reveal] blocks (see utils/reveal.js);
  // complements the .reveal system below, which is left untouched.
  useRevealOnScroll(route)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute())
      if (!window.location.hash.includes('quality')) {
        window.scrollTo({ top: 0 })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Reveal-on-scroll, reproduced from the original bundle: an
  // IntersectionObserver (threshold 0.08) plus a MutationObserver so
  // .reveal elements added after a route change are observed too, and a
  // 400ms pass that reveals anything already above the fold.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )

    const observeAll = (root) =>
      root.querySelectorAll('.reveal:not(.in)').forEach((el) => observer.observe(el))

    observeAll(document)

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) =>
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (
              node.classList &&
              node.classList.contains('reveal') &&
              !node.classList.contains('in')
            ) {
              observer.observe(node)
            }
            observeAll(node)
          }
        }),
      )
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    const timer = setTimeout(
      () =>
        document.querySelectorAll('.reveal').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('in')
          }
        }),
      400,
    )

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      clearTimeout(timer)
    }
  }, [route])

  let page
  if (route === 'catalog') {
    page = <Catalog />
  } else if (route.startsWith('product/')) {
    page = <ProductDetail id={route.slice(8)} />
  } else if (route === 'basket') {
    page = <Basket />
  } else if (route === 'about') {
    page = <About />
  } else if (route === 'contact') {
    page = <Contact />
  } else {
    page = <Home />
  }

  return (
    <>
      <Header route={route.split('/')[0]} />
      {page}
      <Footer />
    </>
  )
}
