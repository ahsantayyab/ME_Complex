# Mervi Event Complex — Website (React + Vite)

Premium cinematic website for **Mervi Event Complex, Talagang**:

- `index.html` — main site: hall film, clips, 3D photo ring, panorama, filterable gallery, full menu with "build your menu", WhatsApp booking form, Google Map.
- `explore.html` — **full-screen 3D walkthrough** (three.js): scroll to walk from the forecourt through the lobby, hall, stages and lounge; drag to look around; auto tour.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # output in /dist
```

## Deploy — Netlify (easiest)
**Option A – drag & drop:** run `npm run build`, open https://app.netlify.com/drop and drag the `dist` folder in.
**Option B – from GitHub:** push this folder to a GitHub repo → Netlify → *Add new site → Import from Git*. `netlify.toml` already sets build command `npm run build` and publish folder `dist`.

## Deploy — Vercel
Push to GitHub → https://vercel.com/new → import the repo → Deploy. `vercel.json` is already configured (Vite, output `dist`).

## Editing content
Everything (phone numbers, menu, services, occasions, gallery, clips, 3D walkthrough stops) lives in **`src/data/content.js`**.
To add a stop to the 3D walkthrough, put a 16:9 photo in `public/img/` (1600px) and `public/img/hd/` (2048px) and add it to `STATIONS`.
Images and the hall video are in **`public/img`** and **`public/video`** — replace files with the same names to update them.

## Structure
```
src/
  App.jsx                 page layout & shared state (selected menu items)
  styles.css              all styling
  data/content.js         all text, menu, contacts
  hooks/                  useReveal (scroll animations), useReducedMotion
  explore/                3D walkthrough page (Explore3D.jsx, explore.css)
  components/
    Loader, Navbar, Hero, Marquee, About, Stage, Occasions (pinned scroll),
    Walkthrough (hall film), Tour3D (three.js), Gallery, Menu, Quote,
    Services (+ booking steps), Location (Google Map), Booking (WhatsApp form),
    Footer, Floating (WhatsApp / mobile call bar), Lightbox, Icons
```
