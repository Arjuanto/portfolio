# Arjuanto — Portfolio

Personal portfolio site. React 18 + Vite, no other dependencies.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Edit content

All text, projects, links and certificates live in `src/data.js`. A link set to `''` is hidden, so there are no dead links.

- **Resume:** export the CV to PDF, save it as `public/cv-arjuanto.pdf`, then set `resume: '/cv-arjuanto.pdf'` in `src/data.js`.
- **Kebaya demo:** once the capstone is deployed, add `{ label: 'Live demo', url: '...' }` to its `links`.
- **Screenshots:** put images in `public/` and set `image: '/file-name.jpg'` plus an `imageAlt` description.

## Deploy to Vercel

1. Push this folder to a new GitHub repo (for example `portfolio`).
2. On vercel.com: **Add New → Project**, import the repo.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

Every push to `main` redeploys the site.
