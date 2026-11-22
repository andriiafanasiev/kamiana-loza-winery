# Kamiana Loza · winery website

Two-page website for a fictional family winery near the Dniester estuary. Built mobile first as a portfolio piece for small-business sites.

**Live:** https://andriiafanasiev.github.io/kamiana-loza-winery/

## Pages

- **Home** (`index.html`): story, a year on the vineyard, wine collection, cellar, tastings and visit booking
- **Shop** (`shop.html`): wine catalogue with filters, sorting and a cart

## Highlights

- Every bottle is drawn in SVG from data: glass colour, capsule, label and wine tone
- Wine detail sheet with tasting notes, serving temperature, ageing and food pairing (bottom sheet on phones, side panel on desktop)
- Cart shared between pages (localStorage), quantity controls, free delivery progress bar and a checkout form with age confirmation
- Pinned horizontal "year on the vineyard" timeline on desktop, swipe on phones
- Tasting booking with a guest stepper and live total
- Smooth scrolling (Lenis), heading reveals and scroll-scrubbed text (GSAP + SplitText), `prefers-reduced-motion` respected

## Stack

Vite (multi-page), Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Fonts: Cormorant Garamond and Golos Text. Photos: Unsplash.

```
src/
  data.js     wines and tastings
  bottle.js   SVG bottle renderer
  cart.js     cart store and drawer
  main.js     home page
  shop.js     shop page
  lib/        shared motion and UI helpers
```

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Notes

The brand, wines and prices are made up. Orders and bookings are not sent anywhere. Content is in Ukrainian.
