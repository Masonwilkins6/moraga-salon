# Moraga Salon Website (Next.js + TypeScript + Tailwind)

A polished, portfolio-ready small business website starter for **Moraga Salon** in San Diego, California.

> **Business address:** 4390 Moraga Ave, San Diego, CA 92117  
> **Important:** Phone number, email, and business hours are currently editable placeholders and should be verified with the owner before production launch.

---

## 1) Project Overview

This project is a complete v1 website for a local hair salon. It is designed to be:

- Easy for a computer science student to run and customize locally
- Useful as a real demo for local-business client outreach
- Structured professionally for future production upgrades

### Included pages
- Home
- Services
- About
- Gallery
- Contact
- Custom 404 (`not-found`)

### Included reusable components
- Navbar + MobileMenu
- Footer
- Container + SectionHeading
- CTAButton + Badge
- PageHero
- ServiceCard
- TestimonialCard
- GalleryGrid
- BusinessInfo
- HoursList
- ContactForm

---

## 2) Why this stack was chosen

- **Next.js (App Router):** modern React framework with strong defaults, routing, SEO metadata support, and deployment readiness.
- **TypeScript:** safer refactors and clearer structure for content-heavy business websites.
- **Tailwind CSS:** fast UI styling with consistent spacing/typography and easy visual customization.
- **ESLint:** baseline code quality checks to keep project maintainable.

---

## 3) Why v1 does NOT use a database

This v1 intentionally runs **without any database connection** to optimize for:

1. Fast local startup
2. No infrastructure dependencies
3. Low failure risk for demos and student projects
4. Easy handoff to small-business owners

All content is centralized in code and can be edited in one place.

---

## 4) Future database recommendation: Supabase Postgres

When the business needs dynamic data and admin workflows, use **Supabase Postgres**.

See: [`docs/future-upgrades.md`](docs/future-upgrades.md)

Recommended future use cases:
- Contact form submissions
- Appointment request storage
- Testimonials CMS
- Staff profile management
- Gallery management
- Promotions / announcements

---

## 5) Setup Instructions

### Node version recommendation
- **Node.js 20.12+** (or any modern Node 20 LTS release)

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

Then open:
- http://localhost:3000

### Production build check
```bash
npm run build
npm run start
```

### Linting
```bash
npm run lint
```

---

## 6) Exact commands to run locally

```bash
npm install
npm run dev
```

No Docker, no database, and no paid service setup are required for v1.

---

## 7) Project structure

```text
moraga-salon/
├─ public/
│  └─ images/
│     ├─ gallery/
│     └─ staff/
├─ src/
│  ├─ app/
│  │  ├─ about/
│  │  ├─ contact/
│  │  ├─ gallery/
│  │  ├─ services/
│  │  ├─ api/contact/
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  └─ not-found.tsx
│  ├─ components/
│  ├─ content/
│  │  └─ site-content.ts
│  └─ types/
│     └─ content.ts
├─ docs/
│  └─ future-upgrades.md
└─ README.md
```

---

## 8) How to edit salon content (single source of truth)

Edit:
- `src/content/site-content.ts`

This file holds structured content for:
- business name and contact info
- hours
- hero text
- about content
- services
- testimonials
- gallery items
- staff profiles
- social links
- base SEO copy
- CTA labels

This keeps content from being scattered across many files.

---

## 9) How to replace placeholder images

Current image paths are in `src/content/site-content.ts` and map to:
- `public/images/gallery/*`
- `public/images/staff/*`

To replace images:
1. Add new files to those folders (JPG, PNG, WebP, or SVG).
2. Update the corresponding `src` path in `site-content.ts`.
3. Keep meaningful `alt` text for SEO/accessibility.

---

## 10) How to customize design and brand

### Colors and base visual tone
- Edit CSS variables in `src/app/globals.css`.

### Typography and spacing
- Tailwind utility classes are used throughout components/pages.

### Services and pricing
- Update service categories and cards in `src/content/site-content.ts`.

### Hours and contact details
- Update `business` and `hours` fields in `src/content/site-content.ts`.

### CTA labels/buttons
- Update the `ctas` object in `src/content/site-content.ts`.

---

## 11) Form behavior (v1)

- The contact form UI lives in `src/components/ContactForm.tsx`.
- It submits to a **mock local API route** at `src/app/api/contact/route.ts`.
- The route logs request payload and returns a success response.

This is intentionally scaffolded so you can later connect it to Supabase or an email provider.

---

## 12) Deployment readiness notes

This project is deployment-ready as a static/data-driven v1:
- Page metadata is configured (layout + page-level)
- Semantic headings/sections are used
- Mobile-first responsive layout is built in
- No hidden infrastructure dependencies

Before production launch:
- Verify phone/email/hours with the owner
- Replace placeholder images
- Add legal pages if needed (privacy/terms)
- Connect form handling to a durable backend

---

## 13) Suggested next upgrades

1. Add Supabase Postgres and table-backed content
2. Add admin authentication for content updates
3. Add email/SMS notifications for form submissions
4. Add Google Business Profile integration enhancements
5. Add testimonials moderation workflow
6. Add basic analytics + conversion event tracking

---

## 14) Troubleshooting

### `npm install` fails
- Confirm Node version is 20.12+
- Delete `node_modules` and `package-lock.json`, then reinstall

### Styles not loading
- Confirm `src/app/globals.css` includes `@import 'tailwindcss';`
- Restart dev server after dependency changes

### Form does not submit
- Confirm dev server is running and `/api/contact` route exists
- Check browser console/network tab for request errors

### Build fails on content edits
- Validate edited TypeScript structure in `src/content/site-content.ts`
- Ensure image paths point to existing files in `public/`

---

## Summary

- **No database is required** for local startup.
- **Supabase is a future upgrade path**, not a v1 dependency.
- All core business content is centralized for fast client customization.
