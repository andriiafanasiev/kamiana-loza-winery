# Kamiana Loza

Demo website for a fictional family winery near Prymorske, Odesa region. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/kamiana-loza-winery/

## Features

- Full-screen hero with a slow zoom and parallax on the photo
- Wine range as a pinned horizontal scroll on desktop and a swipe row on phones; every bottle is drawn in SVG with its own glass, capsule and label
- Order cart in a side drawer (kept in localStorage) with a free-delivery progress bar and checkout form
- Seasons of the vineyard, three tastings and a booking form
- EN / UA language switch (`?lang=uk` also works)

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis. Photos from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: the winery, the family and the prices are fictional, and the forms send nothing.
