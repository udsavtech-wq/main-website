# UDSAV Techsoft website

Corporate website with enquiry and resume forms and a small admin panel.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Supabase.

- [User guide](docs/USER-GUIDE.md): using the website and admin panel
- [Technical document](docs/TECHNICAL.md): technology, architecture and security

## Run locally

Needs Node.js 20.9 or later.

**With a hosted Supabase project:** follow "Supabase setup" below, then:

```bash
npm install
npm run dev                       # http://localhost:3000
```

**With local Supabase (needs Docker):**

```bash
npx supabase start -x realtime,imgproxy,mailpit,postgres-meta,studio,edge-runtime,logflare,vector,supavisor
npx supabase status -o env        # copy the URL and keys into .env.local
npm run create-admin -- admin
npm run dev
npx supabase stop                 # when finished
```

Remove the `-x ...` option if you also want Supabase Studio and the other local tools.

## Supabase setup (hosted, for the demo)

1. Create a project at https://supabase.com. Ideally use an account the client will own.
2. Open **SQL Editor**, paste all of `supabase/migrations/20260101000000_init.sql` and click **Run**.
   This creates the tables, access rules and the private `resumes` bucket. Run it once.
3. Under **Authentication**, in the sign-in settings, turn **off** "Allow new users to sign up".
   Leave the Email provider enabled, because the admin login uses it.
4. Copy `.env.example` to `.env.local` (or replace the local test values) and add the
   project URL, publishable key and secret key from **Project Settings > API Keys**.
5. Create the admin account. You will be asked for a password of at least 10 characters:

   ```bash
   npm run create-admin -- yourusername
   ```

   Run the same command again to reset the password. Sign in at `/admin/login`.

Never commit `.env.local` or share the secret key. It gives full access to all data.

## Deploy to Vercel

1. Run `npx vercel` from this folder (or push to a private Git repository and import it).
2. In **Project Settings > Environment Variables**, add all five variables from `.env.example`.
   Set `NEXT_PUBLIC_SITE_URL` to the deployed address.
3. Deploy with `npx vercel --prod`. Redeploy after changing any `NEXT_PUBLIC_` variable,
   because those values are fixed when the site is built.

Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` for the demo so search engines are asked not to index it.
Set it to `true` only for the real launch.

## Editing content

| What | Where |
|---|---|
| Email, phone, WhatsApp, social links, website, map | `src/config/site.ts` |
| Services, modules, processes | `src/content/services.ts` |
| Industries, technologies, values, engagement models | `src/content/general.ts` |
| Menu and footer links | `src/content/navigation.ts` |
| Form service options and resume size | `src/content/forms.ts` |
| Page text and SEO titles/descriptions | `src/app/(site)/**/page.tsx` |
| Photos | `public/images/`, `src/content/photos.ts` |
| Logo | `src/components/Logo.tsx`, `src/app/icon.svg`, `public/logo.svg` |

If you change the resume size limit, also change `file_size_limit` for the bucket in Supabase,
and the "5 MB" wording in the form and validation messages.

Job openings are managed in the admin panel and need no code change.

## How data is protected

- Row Level Security is on for every table, with no public policies. The public key cannot
  read or write form data. All writes go through server code that validates them.
- Resumes are in a private bucket. Only a signed-in admin can get a download link, which
  expires after one minute.
- Uploads use a one-time link. The server checks the size and PDF file signature before
  saving. This is **not a virus scan**: open downloaded resumes with normal caution.
- Spam protection is a hidden trap field plus limits per IP address: 5 enquiries and
  5 resume attempts per hour, and 10 admin sign-in attempts per 15 minutes. Failed
  uploads count too. People sharing one office network share a limit. This will not stop
  every bot.
- Unfinished uploads older than three hours are removed when a later resume is submitted.
- The IP address comes from headers that Vercel sets. On other hosting, the reverse proxy
  must overwrite `x-real-ip` / `x-forwarded-for`, or the limits can be bypassed.

## Before the real launch

- [ ] Add real contact details and the domain.
- [ ] Check that the Contact page map pin is at the correct building.
- [ ] Have the Privacy Policy and Terms reviewed, fill in the [bracketed] items and remove the draft banner.
- [ ] Get the client's approval for the new text (`docs/NEW-COPY.md`) and the logo.
- [ ] Check current Vercel and Supabase plan terms. Vercel's free Hobby plan is for
      non-commercial use, and free Supabase projects can be paused when inactive.
- [ ] Set up backups that cover both the database and the resume files.
- [ ] Tell the client there are **no email notifications**: they must check `/admin`.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Not included

Email notifications, CAPTCHA, analytics and cookie banner, candidate or client logins,
page content editing (CMS), blog, Clients/Partners page, CRM/ATS integration.
