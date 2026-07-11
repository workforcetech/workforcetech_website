# Workforce Tech — Marketing Website

Premium marketing site for Workforce Tech Ltd, a UK technology consultancy and recruitment
company. Built with Next.js App Router, TypeScript, Tailwind CSS v4 and shadcn/ui.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui (Base UI primitives)
- **Animation:** Framer Motion
- **Fonts:** Manrope (headings), Inter (body)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                Routes (App Router) — one folder per page/section
  components/
    layout/           Header, footer, cookie banner, shared layout primitives
    home/              Homepage sections
    about/             About page sections
    services/          Service pages sections
    industries/         Industry pages sections
    case-studies/       Case study components
    careers/            Job board, job cards, apply form
    insights/           Blog/resources components
    contact/            Contact form, sidebar, map
    motion/             Scroll-reveal and animated counter primitives
    ui/                 shadcn/ui components
  lib/
    data/               Typed content data (services, industries, jobs, insights, etc.)
    site-config.ts      Company name, contact details, social links
```

## Content model

All page content lives in typed data files under `src/lib/data/`. Services and industries pages
are dynamic routes (`[slug]`) driven by this data — add an entry to the array and the page is
generated automatically with its own metadata and static params.

## Known placeholders — replace before launch

- **Leadership bios** (`src/lib/data/team.ts`) — real names, photos and bios not yet added.
- **Testimonials** (`src/lib/data/testimonials.ts`) — illustrative quotes, not real client feedback.
- **Case study clients** (`src/lib/data/case-studies.ts`) — anonymised/illustrative engagements.
- **Company address & phone** (`src/lib/site-config.ts`) — placeholder London address.
- **Job listings** (`src/lib/data/jobs.ts`) — sample roles for demonstration.

## Integrations not yet wired up

This build ships with mock/local-state forms (contact form, job application, newsletter) so the
site runs standalone with no backend. The following are stubbed for a future phase:

- Supabase / PostgreSQL (database, auth)
- Firebase Authentication
- OpenAI API (AI chat, resume review, job matching)
- Stripe (payments)
- Resend (transactional email)
- Cloudinary (media/resume storage)
- Calendly (consultation booking)

## SEO

- Per-page metadata, canonical URLs and OpenGraph/Twitter cards
- Dynamic OG image at `/opengraph-image`
- `sitemap.xml` and `robots.txt` generated from live content data
- JSON-LD structured data: `Organization` (site-wide), `JobPosting` (job pages), `Article` (insight
  pages)
