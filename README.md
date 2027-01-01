# Arjuanto · Portfolio

Personal portfolio site, live at https://arjuanto.vercel.app. React 18 + Vite, plus Lenis for smooth scrolling and self-hosted Fontsource fonts (Inter, Space Grotesk, JetBrains Mono). Some effects are React Bits components copied into `src/components/` (see the license file there).
Design direction and the reason behind each visual choice: [DESIGN.md](DESIGN.md).

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Edit content

All text, projects, links and certificates live in `src/data.js`. A link set to `''` is hidden, so there are no dead links.

- **Resume:** the CV is `public/Arjuanto.pdf`, linked from `profile.resume`. Its source is `cv/cv.html`: edit that, then run `npm run cv` to print the PDF (uses Chrome or Edge; set `CHROME_PATH` if it isn't found).
- **Kebaya demo:** once the capstone is deployed, add `{ label: 'Live demo', url: '...' }` to its `links`.
- **Screenshots:** put images in `public/` and set `image: '/file-name.jpg'`, `imageWidth`, `imageHeight` (the file's pixel size, so the layout doesn't shift while it loads) and an `imageAlt` description. Optionally add `imageSrcSet` with smaller WebP copies (see Portal Guru) so phones download less.
- **Link preview image:** `public/og.png` (1200×630) is what LinkedIn, WhatsApp and others show when the URL is shared. Re-capture it if the hero text changes.

## Halaman versi Indonesia (/id)

`https://arjuanto.vercel.app/id` is a separate page in Indonesian for local business owners: examples, prices, how it works and WhatsApp buttons. It shares the header, effects and case-study layout with the English page through `src/shared.jsx`.

- All its text, prices and the WhatsApp number live in `src/id/data.js`. Write the number as `08...`; the links convert it.
- When the launch promo is used up, remove the `promo` line from the landing page package there and update its `harga` and `catatan`.
- `public/og-id.png` (1200×630) is the picture WhatsApp shows when the link is shared. Re-capture it if the hero text changes.
- Examples that aren't client work carry a `Demo` badge, and every example states my actual role.

## Build

`npm run build` builds the site, then prerenders it: `src/entry-server.jsx` renders both pages to HTML and `scripts/prerender.mjs` writes them into `dist/index.html` and `dist/id/index.html`, so text shows before any JavaScript runs. The browser then hydrates that HTML (`src/main.jsx`). Code that touches `window` or `document` must stay inside effects or event handlers, or the prerender step fails.

## Deploy

Hosted on Vercel, connected to this repo. Every push to `main` redeploys the site.

## Analytics

Vercel Web Analytics (cookieless) is loaded by one script tag in `index.html` and must stay enabled in the project's Analytics tab on Vercel.
The free (Hobby) plan shows visitors, pages, referrers, countries, devices and browsers. UTM parameters (`?utm_source=...`) need the paid Web Analytics Plus, so tagged links are not visible on the free plan.

To see which application a visit came from, share a per-company link instead: `https://arjuanto.vercel.app/for/company-name` (lowercase, dashes, one segment). `vercel.json` serves the normal page there, and the path shows up under **Pages** in Analytics. Any other unknown path still returns 404.
