import { useEffect, useState } from 'react'
import bundledProducts from '../data/products.json'

// CBRO API integration (PHP/MySQL backend on Hostinger).
// Every call is best-effort: when the API is unreachable (for example the
// GitHub Pages preview, which has no PHP backend), the site silently falls
// back to the bundled products.json and the built-in default values, so the
// site behaves exactly as it did before the backend existed.

const API_BASE = './api'

let productsPromise = null
export function fetchApiProducts() {
  if (!productsPromise) {
    productsPromise = fetch(`${API_BASE}/products.php`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.ok && Array.isArray(data.products) && data.products.length > 0) {
          return data.products
        }
        return null
      })
      .catch(() => null)
  }
  return productsPromise
}

let settingsPromise = null
export function fetchApiSettings() {
  if (!settingsPromise) {
    settingsPromise = fetch(`${API_BASE}/settings.php`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => (data && data.ok && data.settings ? data.settings : null))
      .catch(() => null)
  }
  return settingsPromise
}

// Products: starts with the bundled catalog, swaps in the API catalog when it responds.
export function useProducts() {
  const [products, setProducts] = useState(bundledProducts)
  useEffect(() => {
    let alive = true
    fetchApiProducts().then((apiProducts) => {
      if (alive && apiProducts) setProducts(apiProducts)
    })
    return () => {
      alive = false
    }
  }, [])
  return products
}

// Settings: starts with the provided defaults, swaps in API values when they respond.
export function useSettings(defaults) {
  const [settings, setSettings] = useState(defaults)
  useEffect(() => {
    let alive = true
    fetchApiSettings().then((apiSettings) => {
      if (!alive || !apiSettings) return
      setSettings((prev) => {
        const next = { ...prev }
        for (const key of Object.keys(prev)) {
          if (apiSettings[key] !== undefined && apiSettings[key] !== null && apiSettings[key] !== '') {
            next[key] = apiSettings[key]
          }
        }
        return next
      })
    })
    return () => {
      alive = false
    }
    // defaults are module-level constants at each call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return settings
}

// SEO: applies the admin-editable site_title / meta_description to the live
// document head whenever the settings API responds. Without the API (for
// example the GitHub Pages preview) the static index.html values stay as-is.
export function useLiveSeo(defaults) {
  const settings = useSettings(defaults)
  useEffect(() => {
    if (settings.site_title) {
      document.title = settings.site_title
    }
    if (settings.meta_description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', settings.meta_description)
    }
  }, [settings.site_title, settings.meta_description])
  return settings
}

function postJson(path, payload) {
  return fetch(`${API_BASE}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
    .then((res) => res.ok)
    .catch(() => false)
}

// Fire-and-forget: callers keep their existing localStorage behaviour regardless.
export function postEnquiry(enquiry) {
  return postJson('enquiry.php', enquiry)
}

export function postMessage(values, source) {
  return postJson('message.php', { ...values, source })
}
