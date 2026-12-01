# UDSAV Techsoft Website: Technical Document

For developers who maintain or host the website. Setup and deployment commands are in the
[README](../README.md).

## 1. Technology stack

| Area | Technology | Version* | Used for |
|---|---|---|---|
| Framework | Next.js (App Router, Turbopack) | 16.4 | Pages, server rendering, server actions |
| UI library | React | 19.3 | Components |
| Language | TypeScript (strict) | 5.9 | All application code |
| Styling | Tailwind CSS | 4.3 | Styling and design tokens |
| Fonts | Inter, Poppins via `next/font` | | Self-hosted at build time |
| Validation | Zod | 4 | Form validation in browser and server |
| Database | Supabase Postgres | 17 locally | Jobs, enquiries, applications |
| Authentication | Supabase Auth with `@supabase/ssr` | | Admin sign-in, cookie sessions |
| File storage | Supabase Storage | | Private resume files |
| Supabase client | `@supabase/supabase-js` | 2 | Database, auth and storage calls |
| Linting | ESLint with `eslint-config-next` | 9 | Code checks |
| Package manager | npm | | Dependencies |
| Local backend | Supabase CLI and Docker | | Optional local development |
| Hosting | Vercel | | Application hosting |
| Map | Google Maps embed (no API key) | | Contact page |

\* `package.json` and `package-lock.json` are the source of truth. The database version of a
hosted project is set by Supabase.

## 2. Architecture

```
Browser ──► Next.js on Vercel ──(secret key, server only)──► Supabase Postgres
   │             │  server actions, route handler                 Supabase Auth
   │             └──────────────────────────────────────────────► Supabase Storage
   └──(one-time signed upload link)─────────────────────────────► Supabase Storage
```

- Most public pages are prerendered. `/careers` and the admin pages render on each request.
  `/submit-resume` and `/request-consultation` also render per request to read the URL.
- The browser never reads or writes database tables directly.
- Resume files go straight from the browser to storage, so they do not pass through the
  web server.

## 3. Project structure

| Path | Contents |
|---|---|
| `src/app/(site)/` | Public pages |
| `src/app/admin/` | Admin sign-in and panel |
| `src/actions/` | Server actions: `enquiry`, `application`, `admin` |
| `src/components/` | Layout, UI, form and admin components |
| `src/content/` | Website text, menus, form options, photo list |
| `src/config/site.ts` | Company details, contacts, social links, map search |
| `src/lib/` | Validation, auth, rate limiting, SEO, Supabase clients |
| `src/proxy.ts` | Refreshes the admin session (Next.js 16 name for middleware) |
| `supabase/migrations/` | Database and storage setup script |
| `scripts/create-admin.mjs` | Creates the admin account or resets its password |
| `docs/` | Guides, image credits, text needing approval |

## 4. Data model

| Table | Purpose | Notes |
|---|---|---|
| `jobs` | Job openings | `published` controls visibility |
| `enquiries` | Business enquiries | Status: `new`, `in_progress`, `closed` |
| `applications` | Candidate submissions | Status: `new`, `reviewed`, `shortlisted`, `rejected`; `job_id` is cleared if the job is deleted, `job_title` is kept |
| `upload_tickets` | One-time permission to attach an upload | Removed when used |
| `rate_limits` | Submission and sign-in counters | Updated by `check_rate_limit()` |

Storage bucket `resumes`: private, `application/pdf` only, 5 MB maximum.

## 5. Main flows

**Enquiry:** browser validation → server action → spam-trap check → server validation →
rate limit → insert.

**Resume:**
1. `prepareResumeUpload` validates the fields and file details, applies the rate limit,
   creates a ticket and returns a signed upload link.
2. The browser uploads the PDF to storage.
3. `submitApplication` claims the ticket (single use), checks the stored file's size and
   `%PDF-` signature, then saves the application. Invalid files are removed.

**Admin sign-in:** the username is mapped to `<username>@admin.udsav.local`, an internal
address that does not receive mail. Access also requires `app_metadata.role = "admin"`,
which is set by the admin script.

**Resume download:** the route checks the admin session, then redirects to a signed link
that expires after 60 seconds.

## 6. Security

- Row Level Security is enabled on all tables with no policies, and the `anon` and
  `authenticated` roles have no table access.
- The Supabase secret key is used only in server code. It bypasses Row Level Security, so
  every admin page, action and route calls `requireAdmin()`.
- Session cookies are `httpOnly`, `sameSite=lax`, and `secure` in production.
- Spam protection: hidden trap field, plus per-IP limits of 5 enquiries per hour,
  5 resume attempts per hour and 10 sign-in attempts per 15 minutes. IP addresses are
  stored as keyed hashes. These limits cover the website's own forms and sign-in page,
  not direct calls to Supabase Auth.
- Response headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`.
- Public sign-up should be disabled in Supabase.

**Limitations:** no virus scanning, CAPTCHA, multi-factor sign-in, audit log or
Content-Security-Policy. The rate limit trusts IP headers set by Vercel; another host's
reverse proxy must overwrite them.

## 7. Environment variables

| Name | Secret | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project address |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | No | Sign-in and signed uploads |
| `SUPABASE_SECRET_KEY` | **Yes** | Server access to data and files |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical links, sitemap, structured data |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No | `true` only for the real launch |

`NEXT_PUBLIC_` values are fixed at build time, so redeploy after changing them.
Never commit `.env.local`.

## 8. SEO

Per-page titles, descriptions and canonical links; Open Graph data; `sitemap.xml`;
`robots.txt`; Organization/ProfessionalService and Service structured data. While
indexing is off, pages are marked `noindex` and `robots.txt` disallows crawling.
Google Search Console and analytics are not set up.

## 9. Maintenance

- **Checks:** `npm run lint`, `npm run typecheck`, `npm run build`.
- **Tests:** there is no automated test suite in this repository.
- **Updates:** apply dependency and security updates regularly, then run the checks and
  test the forms and admin panel.
- **Database changes:** add a new file in `supabase/migrations/`. Do not edit or rerun the
  first script on a project that is already set up.
- **Backups:** plan backups for both the database and the resume files. Check what your
  Supabase plan includes; database backups do not include stored files.
- **Cleanup:** abandoned uploads older than three hours are removed only when a later
  resume is submitted.
- **Data retention:** records are kept until an admin deletes them.

## 10. Not included

Email notifications, CAPTCHA, analytics and cookie banner, candidate or client logins,
page content management, blog, Clients/Partners page, CRM or ATS integration.
