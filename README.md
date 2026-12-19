# Kathiresan S — Portfolio

Personal portfolio for a Full-Stack Developer (Angular · ASP.NET Core · Node.js).

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React
Fully static: every page is pre-rendered at build time, so it runs on the free Vercel Hobby plan at no cost.

## Editing content

All text comes from **`src/data/profile.ts`**, so you never need to touch components to update content.

| What | Where |
| --- | --- |
| GitHub / LinkedIn URLs | `profile.github`, `profile.linkedin` (links stay hidden while empty) |
| Employee Management API repo | `featuredProject.repo` (hidden while empty) |
| Availability badge | `profile.available` (`false` hides it) |
| Experience, projects, metrics | `experience`, `caseStudies`, `impact`, `stats` |
| Resume PDF | replace `public/resume/Kathiresan_S_Resume.pdf` |

Text wrapped in `**double asterisks**` renders bold.

## Run locally

Requires Node.js 20+ (`.nvmrc` is provided).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
npm start          # serve the production build
```

## Compiled static version (any web host)

```bash
npm run export          # writes plain HTML/CSS/JS to ./out
npm run serve:static    # preview it at http://localhost:4000
```

Upload the contents of `out/` to any static host (Netlify, GitHub Pages, cPanel, S3…).
Set `NEXT_PUBLIC_SITE_URL` before exporting so canonical/Open Graph links use your real domain.
Open it through a web server; double-clicking `out/index.html` won't load styles, because asset paths start at the site root.

## Optional environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your final URL, e.g. `https://kathiresan.vercel.app`. Used for canonical/Open Graph links. On Vercel the production domain is detected automatically, so this is only needed for a custom domain. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | A free form-service URL (for example a Formspree form endpoint). When set, the contact form sends messages there; without it the form opens the visitor's email app with the message pre-filled. |

## Deploy to Vercel (free Hobby plan)

1. **Push the code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Sign in at <https://vercel.com> with your GitHub account (choose the free **Hobby** plan).
3. Click **Add New… → Project**, then **Import** the `portfolio` repository.
4. Vercel detects **Next.js** automatically. Keep the defaults:
   - Build command: `next build`
   - Output: `.next`
   - Node.js version: 20.x or later (Project → Settings → General)
5. *(Optional)* add the environment variables above under **Settings → Environment Variables**.
6. Click **Deploy**. After about a minute your site is live at `https://<project-name>.vercel.app`.
7. To get a nicer free subdomain, open **Settings → Domains** and rename it, e.g. `kathiresan-s.vercel.app`.

Every later `git push` to `main` redeploys automatically; pull requests get preview URLs.

**Alternative (no GitHub):** `npm i -g vercel`, then run `vercel` in this folder and `vercel --prod` to publish.

## Project structure

```
src/
  app/            layout (SEO metadata), page, OG image, sitemap, robots, icons
  components/
    layout/       navbar (scroll progress, mobile menu), command palette (Ctrl K), footer
    sections/     hero + architecture diagram, stack bento, projects, experience, impact, education, contact
    ui/           reveal, counter, spotlight card, progress ring, typing text, icons
  data/profile.ts all portfolio content
public/resume/    downloadable resume
design/           approved design mockups (not deployed; see .vercelignore)
```

## Accessibility & performance

- Respects `prefers-reduced-motion` (animations and packet flow are disabled).
- Semantic landmarks, skip link, keyboard-navigable command palette, visible focus rings.
- Dark theme by default with a persisted light theme and no flash on load.
- Static output, `next/font` self-hosted fonts, no external images.
