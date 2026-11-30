# Palgo Landing Page v2: React + Vite

Redesigned with scroll-driven animations (hero, vehicle picker, bike-on-the-road ride-along, sticky phone, live errands).

## Run
```bash
npm install
npm start        # http://localhost:5173
npm run build    # outputs dist/ (upload to Netlify / Vercel)
```

## Add your own images
- **App screenshots:** drop them in `public/screens/` named `home.png`, `post.png`, `offers.png`, `map.png`, `wallet.png`
  (names/extensions can be changed in `src/config/screens.js`). Until a file exists, a built-in dummy screen shows.
- **Logo:** put `logo.svg` (or change the path in `src/config/screens.js`) in `public/`. Falls back to the "P" mark.

## Where things live
- `src/sections/`   Hero, Marquee, Picker (vehicle tabs + drag-to-turn), RouteRide (scroll-driven bike), Features, LiveErrands
- `src/pages/Home.jsx`  page assembly, How it works, runner banner, FAQ, waitlist, about, contact
- `src/hooks/motion.jsx`  Reveal, SplitWords, CountUp, scroll progress/parallax hooks
- `src/styles.css`  all styling + brand colours (CSS variables at the top)
