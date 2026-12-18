# YourRankBuddy

The personal SEO brand and portfolio of **Abdul Wahab**, an SEO content writer and strategist who writes content that ranks on Google and gets cited in AI search, for SaaS, ecommerce, B2B, local and legal brands.

> Your SEO Partner. Your Growth Buddy.

- **Stack:** React 19, Vite 8, TypeScript, React Router 7, Lucide icons, plain CSS with design tokens
- **Rendering:** every page is **prerendered to static HTML** at build time and then hydrated. Search engines and social previews get real content and per-page metadata, with no server needed.
- **Hosting:** Vercel (static output in `dist/`)

---

## Local development

Requires **Node.js 20+**.

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check, build, prerender, sitemap, robots.txt
npm run preview    # serve the production build at http://localhost:4173
npm run typecheck  # TypeScript only
npm run assets     # regenerate favicons, wordmarks and og-image.png (needs Chrome or Edge)
```

The dev server renders on the client only. To test the real production output (prerendered HTML and metadata), use `npm run build && npm run preview`.

---

## Project structure

```
public/
  favicon/            favicon.svg, PNG icons, apple-touch-icon
  icons/              logo marks (SVG) + wordmarks (PNG) for profiles and proposals
  images/             put screenshots and photos here
  og-image.png        social share image (1200×630)
  site.webmanifest
api/
  contact.js          serverless function: emails the contact card via Resend
scripts/
  prerender.mjs       renders each route to HTML, writes sitemap.xml, robots.txt, 404.html
  build-assets.mjs    regenerates favicons, wordmarks and the OG image
src/
  components/         Logo, Nav, Footer, Button, Counter, SectionHeading, CaseCard, SerpVisual
  sections/           Hero, Stats, About, Services, Industries, Work, Process,
                      Experience, Tools, Testimonials, Contact
  pages/              Home, CaseStudyPage, NotFound
  data/               ALL editable content lives here (see below)
  hooks/              useReveal, useActiveSection, useScrolled
  styles/             tokens.css (design system), base, components, layout, sections, case-study
  utils/              seo.ts (titles, descriptions, Open Graph, JSON-LD), motion.ts
  App.tsx, main.tsx, entry-server.tsx
vercel.json           build settings, clean URLs, security and cache headers
```

---

## Updating content

You never need to touch the layout code to change wording. Everything is in `src/data/`:

| File | What it controls |
|---|---|
| `site.ts` | Domain (`SITE_URL`), name, tagline, **email, LinkedIn, Upwork, portfolio links**, headline stats, nav items |
| `services.ts` | The 10 service cards (the first one is the large featured card) |
| `caseStudies.ts` | Case studies (each gets its own page) and the "page-level wins" cards |
| `content.ts` | Experience timeline, process steps, industries copy, tools, testimonials, certifications |

Page titles, meta descriptions and structured data are in `src/utils/seo.ts`.

### Update contact links

Edit `site.email` and `site.links` in `src/data/site.ts`. The nav, contact section, footer and structured data all read from there.

### Update stats

Edit `stats` in `src/data/site.ts`. The counters animate to whatever value you set. **Use only figures you can verify** (Upwork profile, Semrush, Search Console).

### Add a case study

1. Add an object to `caseStudies` in `src/data/caseStudies.ts`. Copy an existing entry and give it a unique `slug`.
2. That's it. The build creates `/work/<slug>` automatically, adds it to the sitemap and gives it its own title, description and structured data.
3. The Work section on the homepage shows the first two case studies as large cards. To feature a different one, change the order of the array, or edit `src/sections/Work.tsx`.

Fill `metrics` only with data you can source, and always set `metricsSource` and `contributionNote`. Explaining exactly what was yours is part of the brand.

### Add a page-level win

Add an object to `serpWins` in `src/data/caseStudies.ts` (query, client, category, badge, result).

### Images

All images live in `public/images/` as optimized WebP:

| File | Used in |
|---|---|
| `abdul-wahab-160.webp` | Hero intro pill + About card (small portrait) |
| `abdul-wahab.webp` | 480px portrait, spare for future use |
| `work/bryan-fagan-domain-overview.webp`, `work/bryan-fagan-six-month-trend.webp` | Bryan Fagan case study (Semrush, 18 Jul 2026) |
| `work/*-serp.webp` | Full-size Google screenshots (open when a page-level win card is clicked) |
| `work/*-serp-thumb.webp`, `work/rephrasy-ai-overview-thumb.webp` | Cropped thumbnails on the page-level win cards |

**To replace one**, keep the same filename, or update the path in `src/data/caseStudies.ts` (`images` on a case study; `image`, `thumb` and `alt` on a page-level win). Use WebP or AVIF, about 1400px wide for full screenshots and about 760px for thumbnails, and always write a descriptive `alt`.

**To add screenshots to a case study**, add entries to its `images` array with `src`, `alt`, `caption`, `width` and `height` (the real pixel size, which prevents layout shift).

### Testimonials

`testimonials` in `src/data/content.ts` contains verbatim excerpts from real Upwork reviews. To show a full review, paste the client's exact words from your Upwork profile. Never edit a client's wording, and never add reviews that aren't real.

### Logo

The mark is in `src/components/Logo.tsx` and `public/favicon/favicon.svg`. If you change it, run `npm run assets` to regenerate the PNG icons, wordmarks and OG image.

---

## Contact card

The contact section is a four-step "Quick question" card: industry, the kind of content needed, when they want to start, then name, email and an optional note. The questions and options are at the top of `src/sections/Contact.tsx`. It POSTs to `/api/contact` (`api/contact.js`), a Vercel serverless function that emails you through [Resend](https://resend.com). The free tier covers 3,000 emails a month. The API key lives only on Vercel's servers, never in the browser bundle.

Set it up once:

1. Create a free account at [resend.com](https://resend.com) and go to **API Keys → Create API key**.
2. In Vercel, go to **Project → Settings → Environment Variables** and add:
   - `RESEND_API_KEY`: the key from step 1
   - `CONTACT_TO_EMAIL`: the inbox for enquiries. Until you verify your own domain in Resend, this must be the email you signed up to Resend with.
3. Redeploy. Each enquiry arrives with **Reply-To** set to the visitor, so you can just hit Reply.

Optional: after verifying yourrankbuddy.com in Resend, set `CONTACT_FROM_EMAIL` (for example `YourRankBuddy <hello@yourrankbuddy.com>`) and you can send to any inbox.

If the email can't be sent, the card tells the visitor and shows your email address instead. `npm run preview` has no `/api`, so locally the card always shows that message. Use `vercel dev` to test it end to end.

---

## Deploying to Vercel

### 1. Put the project on GitHub

```bash
git init
git add .
git commit -m "YourRankBuddy website"
```

Create an empty repository on GitHub (no README), then:

```bash
git remote add origin https://github.com/<your-username>/yourrankbuddy.git
git branch -M main
git push -u origin main
```

### 2. Import into Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New… → Project**, then pick the `yourrankbuddy` repository.

### 3. Build settings

Vercel reads `vercel.json`, so the defaults are already correct:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |
| Node.js version | 20.x or newer |

Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under Environment Variables (see **Contact card** above).

### 4. Deploy

Click **Deploy**. You'll get a `*.vercel.app` URL in about a minute.

### 5. Connect a custom domain

1. In Vercel: **Project → Settings → Domains → Add**, and enter e.g. `yourrankbuddy.com`. Add `www.yourrankbuddy.com` too and pick one as the primary (the site is configured for `www`).
2. At your domain registrar, add the DNS records Vercel shows you, typically:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` record for `www` → `cname.vercel-dns.com`
3. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
4. **Important:** if your final domain is anything other than `https://www.yourrankbuddy.com`, update `SITE_URL` in `src/data/site.ts` and push. Canonical URLs, Open Graph URLs, structured data, `sitemap.xml` and `robots.txt` are all generated from it.
5. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

### 6. Updating the site later

Edit the files, then:

```bash
git add .
git commit -m "Describe the change"
git push
```

Every push to `main` triggers a new production deploy. Pushes to other branches get preview URLs.

---

## SEO and performance notes

- Each route is prerendered with its own `<title>`, meta description, canonical, Open Graph/Twitter tags and JSON-LD (`Person`, `ProfessionalService`, `WebSite` on the homepage; `Article` and `BreadcrumbList` on case studies).
- `sitemap.xml`, `robots.txt` and a real `404.html` (served with a 404 status by Vercel) are generated on every build.
- Fonts (Sora and Manrope variable) are self-hosted via Fontsource. There are no third-party scripts, trackers or cookies.
- Animations use CSS and IntersectionObserver only and respect `prefers-reduced-motion`. Content is fully visible without JavaScript.
- PageSpeed scores have **not** been measured yet. Run [PageSpeed Insights](https://pagespeed.web.dev) on the live URL after deploying.

## Content sourcing

All facts come from Abdul's resume, Upwork profile and public portfolio. Domain metrics for bryanfagan.com are Semrush figures dated 18 July 2026, labeled as site-wide context and not as personal results. Nothing has been invented. Keep it that way.
