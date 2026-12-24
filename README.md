# Skill Jobs – Professional Course Showcase Platform

A production-ready Course Discovery and Showcase Platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, **Neon Serverless PostgreSQL**, **Zod**, **React Hook Form**, and **Framer Motion**.

## Features

- **Public Showcase & Discovery**
  - Premium homepage with hero search, live database-backed statistics, featured courses, categories, value highlights, and CTAs.
  - `/courses` catalog with server-side PostgreSQL search, filtering (category, level, format, tuition, featured), sorting, URL-synced query parameters, pagination, loading skeletons, and empty states.
  - `/courses/[slug]` SEO-friendly course detail pages with dynamic metadata, Open Graph/Twitter cards, JSON-LD `Course` structured data, learning outcomes, expandable curriculum modules, requirements, target audience, instructor bio, enrollment CTA (with inquiry fallback), and related courses.
  - `/categories`, `/about`, `/contact` (persisted to PostgreSQL), `/privacy-policy`, and `/terms`.
- **Secure Admin Portal (`/admin`)**
  - HTTP-only JWT session authentication (`jose` + `bcryptjs`) with Next.js `proxy.ts` route protection and server-side API authorization.
  - Rate-limited login and contact endpoints.
  - Dashboard overview with live KPIs, recent courses, and contact inquiries.
  - Full Course CRUD with dynamic outcomes, requirements, target audience, curriculum module builder, image URL or configurable upload (`local` / `vercel-blob`), live preview modal, publish & featured toggles.
  - Full Category CRUD with icon picker, image upload/URL, course counts, and safe deletion checks.
  - Site Settings editor and Contact Inquiries inbox.
- **SEO & Security**
  - Dynamic `sitemap.xml` and `robots.txt`.
  - Security headers in `next.config.ts`.
  - Zod validation across all APIs and forms, URL protocol sanitization, and safe Prisma queries.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` – Neon **pooled** PostgreSQL connection string (`-pooler` host, `sslmode=require`)
- `DIRECT_URL` – Neon **direct** (unpooled) PostgreSQL connection string for Prisma migrations
- `AUTH_SECRET` – Strong random secret (`openssl rand -base64 32`)
- `NEXT_PUBLIC_SITE_URL` – Canonical public URL (e.g. `https://courses.skilljobs.org`)
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` – Admin login seeded by `npm run db:seed`
- `IMAGE_STORAGE_PROVIDER` – `"local"` (dev filesystem), `"vercel-blob"` (requires `BLOB_READ_WRITE_TOKEN`), or `"url"` (external HTTPS URLs only)

### 3. Run database migrations & seed

```bash
npx prisma migrate deploy
npm run db:seed
```

For local schema iteration, use:

```bash
npm run db:migrate
```

### 4. Start development server

```bash
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the admin dashboard.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel + Neon

1. Push this repository to GitHub.
2. Create a PostgreSQL project on [Neon](https://neon.tech) and copy both the **pooled** (`DATABASE_URL`) and **direct** (`DIRECT_URL`) connection strings.
3. Import the repo into [Vercel](https://vercel.com) and add all environment variables from `.env.example` (set `IMAGE_STORAGE_PROVIDER="vercel-blob"` with `BLOB_READ_WRITE_TOKEN`, or `"url"` for external CDN thumbnails, because Vercel serverless functions have a read-only filesystem).
4. Run migrations and seed against your Neon production database:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```
5. Deploy from Vercel. `npm run build` automatically runs `prisma generate && next build`.
