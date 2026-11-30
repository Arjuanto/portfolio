# Arjuanto · Portfolio

Personal portfolio site, live at https://arjuanto.vercel.app. React 18 + Vite, no other dependencies.
Design direction and the reason behind each visual choice: [DESIGN.md](DESIGN.md).

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Edit content

All text, projects, links and certificates live in `src/data.js`. A link set to `''` is hidden, so there are no dead links.

- **Resume:** the CV is `public/Arjuanto.pdf`, linked from `profile.resume`. Replace the file to update it.
- **Kebaya demo:** once the capstone is deployed, add `{ label: 'Live demo', url: '...' }` to its `links`.
- **Screenshots:** put images in `public/` and set `image: '/file-name.jpg'`, `imageWidth`, `imageHeight` (the file's pixel size, so the layout doesn't shift while it loads) and an `imageAlt` description. Optionally add `imageSrcSet` with smaller WebP copies (see Portal Guru) so phones download less.
- **Link preview image:** `public/og.png` (1200×630) is what LinkedIn, WhatsApp and others show when the URL is shared. Re-capture it if the hero text changes.

## Deploy

Hosted on Vercel, connected to this repo. Every push to `main` redeploys the site.

## Analytics

Vercel Web Analytics (cookieless) is loaded by one script tag in `index.html` and must stay enabled in the project's Analytics tab on Vercel.
To see which application a visit came from, share tagged links such as `https://arjuanto.vercel.app/?utm_source=company-name`; they show up under UTM Parameters in the dashboard.
