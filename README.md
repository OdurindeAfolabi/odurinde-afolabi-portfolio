# Odurinde Afolabi — Portfolio

Personal portfolio site: dark mode, blue accent, React + Vite + Tailwind CSS + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. **Push this repo to GitHub** (create a repo and push the `odurinde-afolabi-portfolio` folder).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → Import your GitHub repo.
3. **Build settings** (usually auto-detected):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. Your site will be at `your-project.vercel.app`.
5. Optional: **Settings** → **Domains** to add a custom domain (e.g. `odurindeafolabi.com`).

The project includes a `vercel.json` so these settings are applied automatically when you import the repo.

## Content

- Edit `src/data/content.ts` to update copy, projects, experience, links, and assets.
- Replace `public/avatar.jpg` with your own headshot.
- Add a resume PDF and set `resumePdf` in `site` when hosted.

## App store screenshots (optional)

To pull screenshots from app store links into the project, you can add a script that fetches store pages and downloads screenshot images into `public/projects/`, then set `project.image` in `content.ts` for each app.
