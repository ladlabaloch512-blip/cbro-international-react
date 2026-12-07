// Hash navigation helper, reproduced exactly from the original bundle
// (function `ae` in the compiled build).
export function navigate(route, anchorId, params) {
  if (params) {
    sessionStorage.setItem('cb16-route-params', JSON.stringify(params))
  } else {
    sessionStorage.removeItem('cb16-route-params')
  }
  const target = '#/' + route
  if (window.location.hash === target) {
    if (anchorId) {
      setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0 })
    }
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    window.location.hash = target
    if (anchorId) {
      setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' })
      }, 250)
    }
  }
}

import { postMessage } from './api.js'

// Saves a contact/about form message to localStorage, exactly as the
// original bundle does (function `du`, key "cb16-messages").
// Also posts to the PHP API when a backend is available; the localStorage
// behaviour above is unchanged and remains the fallback.
export function saveMessage(values, source = 'contact') {
  postMessage(values, source)
  const entry = { date: new Date().toISOString(), ...values }
  try {
    const existing = JSON.parse(localStorage.getItem('cb16-messages') || '[]')
    localStorage.setItem('cb16-messages', JSON.stringify([...existing, entry]))
  } catch {
    // original silently ignores storage errors
  }
}
