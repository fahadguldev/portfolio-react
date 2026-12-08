# Muhammad Fahad — Portfolio

Personal portfolio of **Muhammad Fahad (Dev Fahad Gul)**, Full Stack Software Engineer.
Live: https://fahadguldev.vercel.app

Built with React 18, Vite and Tailwind CSS. No animation or UI libraries: the first load is about 144 KB over 6 requests.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Updating content

All content lives in `src/data/`, so you rarely need to touch components:

| File | What it holds |
|---|---|
| `profile.js` | Name, title, summary, email, socials, hero stats |
| `experience.js` | Work experience (AitchTech products) and education |
| `projects.js` | Featured case studies + the filterable "More projects" list |
| `social.js` | TikTok creator stats and impact numbers |
| `skills.js` | Skill groups (mirrors the CV) |
| `certificates.js` | Certifications and extracurricular awards |
| `testimonials.js` | Recommendations |

Replace the CV at `public/images/CV_Fahad.pdf`. Images live in `public/images/` as WebP.

## Performance notes

- Self-hosted variable Inter font (no Google Fonts request).
- Scroll animations use one `IntersectionObserver` and CSS (no framer-motion).
- The chatbot and `react-markdown` load only when the chat is opened.
- Analytics (Clarity) loads after the page is interactive.
- Long-lived cache headers for hashed assets are in `vercel.json`.
