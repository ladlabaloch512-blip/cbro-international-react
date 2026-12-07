# CBRO International — Design 16: React Conversion Report

Date: 2026-12-07
Source read: `~/workspace/cbro/original/design-16/` — a compiled Vite/React build
(`index.html`, `assets/index-BZyFbzx0.js` 369 KB minified, `assets/index-CKbU62cZ.css` 21 KB,
`assets/img/{hero.jpg, logo.png, workshop.jpg}`, `favicon.png`).
Live reference: http://ovaiskhanbaloch1.github.io/c-bro-international-designs-2/design-16/

Conversion only. No design changes, no content changes, nothing deployed or published.
Snow's later changes (WhatsApp +92 333 3728888, address New Muslim Town Kotly Behram
Sialkot) were NOT applied. Original contact details are kept exactly: Location
"Sialkot, Pakistan", Website cbrointl.com, Email Info@cbrointl.com.

## How the original was read

The JS bundle was beautified with Prettier into a scratch file outside the deliverable
and read end to end. The application code sits after the React 18.3.1 runtime in the
bundle. Every component, helper and data array was mapped before anything was built.

## Structure mapping (bundle → new source)

| Original (minified) | New file |
|---|---|
| Provider `Gp`, context `cu`, key `cb16-basket` | `src/context/BasketContext.jsx` (`BasketProvider`, `useBasket`) |
| Nav helper `ae` (hash + sessionStorage `cb16-route-params`, anchor scroll) | `src/utils/navigate.js` (`navigate`) |
| Message saver `du` (localStorage `cb16-messages`) | `src/utils/navigate.js` (`saveMessage`) |
| Header `Up` + basket icon `Hp` + drawer | `src/components/Header.jsx` |
| Footer `Kp` | `src/components/Footer.jsx` |
| Product card `uu` | `src/components/ProductCard.jsx` |
| Home `qp`, category tiles `$p`, featured picker `wr`/`Vp` | `src/pages/Home.jsx` |
| Catalog `Yp`, categories `Qp`, page size `Sr = 24` | `src/pages/Catalog.jsx` |
| Product detail `Jp`, description cleaner `Xp` | `src/pages/ProductDetail.jsx` |
| Basket `Zp` (localStorage `cb16-enquiries`) | `src/pages/Basket.jsx` |
| About `tm`, standards `em` | `src/pages/About.jsx` |
| Contact `nm` | `src/pages/Contact.jsx` |
| Router `rm` + route parser `Qo` + reveal observer | `src/App.jsx` |
| Product array `kt` | `src/data/products.json` |
| `assets/index-CKbU62cZ.css` | `src/index.css` — **verbatim, byte-identical** (verified with `diff`) |
| `assets/img/*`, `favicon.png` | `public/assets/img/*`, `public/favicon.png` (originals copied, so the bundle's relative `assets/img/logo.png` etc. references work unchanged) |

Routing is hash-based exactly as the original: `#/` (Home), `#/catalog`,
`#/product/<id>`, `#/basket`, `#/about`, `#/contact`. Vite `base: './'` is set so the
built site works from a sub-folder on static hosting, like the original.

Behaviour reproduced exactly, point by point:

- Basket: add merges by `id` and sums qty; `setQty` clamps to minimum 1; remove, clear;
  count is the qty sum; items persist to localStorage `cb16-basket` as
  `{id, name, category, image, qty}` — verified byte-for-byte against the original.
- Catalog: search matches name + category + type (case-insensitive), category pills
  (initial category can arrive via `cb16-route-params` from the Home tiles),
  "Showing X of Y instruments", load-more in steps of 24, empty-state copy.
  **Note:** the bundle contains no sort control or sort logic, so none was added.
- Product detail: breadcrumb, hover zoom (scale 2.1, transform-origin follows the
  mouse), qty stepper, "ADD TO ENQUIRY BASKET" with 2,200 ms "ADDED TO BASKET" state,
  spec list, description cleaned by the original `Xp` rules (whitespace normalised,
  340-char word-boundary cut with "…", otherwise trimmed to the last full sentence),
  and "Complete the Set" = same-category products first, then others, 3 total.
- Basket page: qty steppers, remove, count line, quote form; on submit it appends
  `{date, name, email, company, message, items:[{id,name,qty}]}` to localStorage
  `cb16-enquiries`, shows the success box, clears the basket and smooth-scrolls to top.
  No backend exists in the original and none was invented.
- About / Contact forms: on submit they append `{date, ...fields}` to localStorage
  `cb16-messages`, show "Message Sent!" and (About/Contact) clear the fields.
- Reveal-on-scroll: IntersectionObserver threshold 0.08, MutationObserver for nodes
  added on route change, and the 400 ms above-the-fold pass — all reproduced.
- All static copy, classNames, DOM structure and image references are verbatim.

## Product data

Extracted programmatically from the bundle array (parsed and exported, not retyped).

- Count verified: **279 products, CB-001 … CB-279**, in original order.
- Fields kept exactly: `id, code, name, category, type, image, imageCount, description, tags`.
- Descriptions are kept exactly as the bundle holds them — many are already cut off
  mid-word in the bundle itself; nothing was completed or invented.

## Build

- `npm install` — OK.
- `npm run build` — **succeeds** (Vite, 28 modules; dist CSS 20.75 KB after Vite's own
  minification of the identical source CSS, JS bundle, `assets/img/*` and
  `favicon.png` all present in `dist/`).

## Verification (original vs rebuild, both served locally)

Headless Chromium (playwright-core), desktop 1366×900 and mobile 390×844, all 6 routes:

- **Rendered body text identical on every route, desktop and mobile** (whitespace-normalised comparison).
- Catalog: "Showing 24 of 279 instruments" on both; 24 cards on both; Home: 4 featured cards on both.
- Screenshot pixel comparison (desktop, first viewport): About, Basket, Catalog and
  Contact are **pixel-identical (mean diff 0.0)**; Home mean diff 0.045 and Product
  0.001 — effectively identical, the residue is remote Shopify image rendering timing.
- Basket flow on the rebuild: add from catalog → header shows "Enquiry Basket (1)" →
  localStorage `cb16-basket` content **identical in shape and values to the original's**
  for the same action → basket page lists it → Remove returns the empty-basket state.
- Search on the rebuild: "forceps" → "Showing 24 of 36 instruments" (filter + pagination work).

## Anything not reproduced exactly?

Nothing in layout, copy, styling or behaviour was found that could not be reproduced.
Two honest notes, neither affects what a visitor sees:

1. The rebuild uses the current Vite/React scaffold versions (React 19, Vite 8);
   the original was built with React 18.3.1. Rendered output was verified identical
   as described above.
2. The original bundle's CSS is used verbatim as source; Vite minifies it again at
   build time, so the built CSS file differs in bytes from the original built CSS
   while containing the same rules.

## Not done (per instructions)

- No deployment, no publishing, no GitHub push.
- No content changes applied (WhatsApp number / new address are for the later
  changes step, after Snow's go).
