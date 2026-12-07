import { useEffect } from 'react'

// Scroll-reveal for [data-reveal] blocks (animation round 2, Snow 2026-12-07).
//
// Safety pattern, mandatory: elements are VISIBLE by default in CSS. This
// hook arms only the elements it actually observes (adding .reveal-armed,
// the hidden start state), reveals each one the first time it enters the
// viewport (threshold 0.12, once only, then unobserves), and a 1500ms
// safety timer reveals everything still armed regardless — so no content
// can ever be left invisible if the observer fails or never fires. If
// IntersectionObserver is unavailable the elements simply stay visible.
// Nothing is gated behind prefers-reduced-motion, per Snow's instruction
// (his phone reports reduced motion and he wants animations visible).
export function useRevealOnScroll(route) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]:not(.reveal-in)'))
    if (els.length === 0) return undefined
    if (!('IntersectionObserver' in window)) return undefined // stay visible

    // Light stagger for siblings sharing a parent (grids, basket rows).
    const byParent = new Map()
    els.forEach((el) => {
      const parent = el.parentElement
      if (!byParent.has(parent)) byParent.set(parent, [])
      byParent.get(parent).push(el)
    })
    byParent.forEach((group) => {
      group.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`
      })
    })

    const reveal = (el) => {
      el.classList.add('reveal-in')
      // After the entrance finishes, drop the armed state and the stagger
      // delay so the element's own hover transitions run at normal speed.
      // The revealed end state equals the default state (opacity 1, no
      // transform), so removing .reveal-armed cannot cause a visual jump.
      window.setTimeout(() => {
        el.classList.remove('reveal-armed')
        el.style.transitionDelay = ''
      }, 1150)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    els.forEach((el) => {
      el.classList.add('reveal-armed')
      observer.observe(el)
    })

    const safety = window.setTimeout(() => els.forEach(reveal), 1500)

    return () => {
      observer.disconnect()
      window.clearTimeout(safety)
    }
  }, [route])
}
