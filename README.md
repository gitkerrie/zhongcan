# WokBridge — 中餐文化出海 MVP 内容站

An Astro static content site for the 辣椒炒肉 (chili stir-fried pork) single-dish closed loop, built SEO- and AdSense-ready.

## Stack

- **Astro 7** (static output, zero JS by default — great Core Web Vitals / SEO)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Content collections** — `recipes`, `stories`, `guides` (markdown in `src/content/`)
- **`@astrojs/sitemap`** — auto sitemap
- Deploy target: Vercel or Netlify (free tier)

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
├── consts.ts                 # site name, domain, nav, social, AdSense publisher ID
├── content.config.ts         # content collection schemas (recipes/stories/guides)
├── content/
│   ├── recipes/chili-stir-fried-pork.md   # precise recipe + substitution ladder
│   ├── stories/chili-stir-fried-pork.md   # cultural story
│   └── guides/where-to-buy-nyc.md         # sourcing guide (NYC template)
├── layouts/BaseLayout.astro  # head meta, OG, JSON-LD, nav, footer
├── components/
│   ├── Nav.astro / Footer.astro
│   ├── EmailCapture.astro    # newsletter (MailerLite/ConvertKit embed)
│   ├── AdSlot.astro          # AdSense slot (empty until approved)
│   ├── SubstitutionLadder.astro  # ingredient → substitute → fallback
│   └── RecipeCard.astro      # printable / screenshot-able recipe card
└── pages/
    ├── index.astro           # homepage
    ├── recipes/[...slug].astro  # recipe + Recipe JSON-LD
    ├── stories/[...slug].astro
    ├── guides/[...slug].astro
    ├── cook-along.astro      # UGC challenge + gallery + submission form
    ├── about.astro / privacy.astro / contact.astro   # AdSense trust pages
    └── 404.astro
public/
├── robots.txt / favicon.svg
```

## Adding dish #2, #3, … (the "format factory")

Drop a markdown file into `src/content/recipes/`, `stories/`, and `guides/` following the schema in `src/content.config.ts`. The dynamic `[...slug].astro` pages pick them up automatically — no code changes.

---

## AdSense readiness checklist

The site is structured to pass AdSense review, but a few things must be done **before applying**:

### Content (most important)
- [ ] 10-15 quality pages of original content (recipes, stories, guides). One dish is not enough — expand to 3-4 dishes before applying.
- [ ] All placeholder content replaced with real, tested recipes and verified sourcing data.
- [ ] No `TODO` / placeholder markers left in published content.

### Trust pages
- [ ] `/about` — real author/org background (not generic).
- [ ] `/privacy` — already covers AdSense cookies; verify it's accurate for your setup.
- [ ] `/contact` — real email and working form.

### Technical
- [ ] Set real domain in `astro.config.mjs` (`site:`) and `src/consts.ts` (`SITE.domain`).
- [ ] Replace `public/robots.txt` sitemap URL with the real domain.
- [ ] Deploy to Vercel/Netlify and confirm HTTPS works.
- [ ] Submit `sitemap-index.xml` in Google Search Console; confirm indexing.

### AdSense application
- [ ] Apply at https://www.google.com/adsense once the above are done and there's steady organic traffic.
- [ ] After approval, set `SITE.adsensePublisherId` in `src/consts.ts` — `<AdSlot>` components start rendering automatically.
- [ ] Verify the AdSense script is loaded site-wide (add to `BaseLayout.astro` `<head>` when approved — kept out intentionally until then to stay policy-clean during review).

---

## TODO (before launch — search the codebase for `TODO`)

- Real domain + brand name (currently `WokBridge` working name)
- Real recipe refinements (the v1 recipe is a draft)
- NYC sourcing guide: real store names/addresses (field research) — currently placeholders
- MailerLite / Tally / Google Form embed URLs (currently `TODO` iframes)
- Social handles (currently placeholder URLs in `consts.ts`)
- Hero images — **recipe hero done** (`/recipes/chili-stir-fried-pork.jpg`, a real 辣椒炒肉 photo from Wikimedia Commons, downloaded locally so it won't 404). Story + guide heroes still placeholders. To add more: download a freely-licensed image to `public/{recipes,stories,guides}/<slug>.jpg`, resize to ~1600px wide / <600KB (`sips -Z 1600 -s formatOptions 82 <file>`), set `heroImage` in the markdown frontmatter. **Avoid hotlinking `images.unsplash.com` URLs** — Unsplash removes photos and they 404 (already happened once). Download to `public/` instead.

## Deploy (Vercel or Netlify)

- **Vercel:** `vercel` (auto-detects Astro). Set output dir `dist`.
- **Netlify:** build command `npm run build`, publish dir `dist`.
- Both serve the static `dist/` on their free tier with HTTPS + global CDN.
# zhongcan
