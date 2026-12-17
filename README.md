# Kamiana Loza

Demo website for a fictional family winery near Prymorske, Odesa region. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/kamiana-loza-winery/

## Features

- Opening where the sun goes down as you scroll: three photos of one valley cross-fade behind the name (`src/dusk.js`)
- The range as a pinned room: seven bottles slide past, the room takes the colour of the wine (`src/range.js`)
- One photographed bottle turned into seven wines: clipped to its outline, glass and capsule tinted with blend modes, each label printed with its own contour lines (`src/bottle.js`)
- Order cart in a side drawer (kept in localStorage) with a free-delivery progress bar and checkout form
- Booking with the next fourteen days as buttons; vineyard dinners only offer summer Saturdays (`src/booking.js`)
- Vineyard seasons as photos that open under the pointer

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis, vanilla JS modules. Photos and mockups from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: the business and the prices are fictional, and the forms send nothing.
