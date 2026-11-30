# DMK Legal Wing — website and administration

The public website and content management system for the Legal Wing (சட்டத்துறை) of the Dravida Munnetra Kazhagam.

- **Public site**: Home, About, Leadership, Activities, News & Updates, Resources, Gallery, District Organisers and Contact, in English and தமிழ்.
- **Administration** (`/admin`): role-based sign-in, dashboard, full create/edit/publish/delete for every content type, CSV import/export of organisers, website settings, a contact inbox, user management and an audit log.

Stack: Next.js 15 (App Router, server actions), React 19, TypeScript, Prisma ORM, custom CSS. Images are processed with `sharp`.

---

## Running locally

```bash
npm install
cp .env.example .env        # then set SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD
npm run db:setup            # creates the database and imports the source data
npm run dev                 # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

Sign in at `/admin` with the `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` from `.env`. **Change that password immediately** under *My account*.

Seeding is idempotent and never overwrites edits: it only adds missing settings and imports organisers, office-bearers and portraits into empty tables.

## Source data

| Data | Source | Where |
| --- | --- | --- |
| 74 district organisers (Tamil Nadu, Puducherry, Karaikal) | *District Organisers Updated List.xlsx – Sheet1.pdf* | `prisma/data/organisers.ts` |
| 25 state office-bearers (President, Secretary, 9 Joint Secretaries, 5 Deputy Secretaries, 9 HQ Advocates) | *Sattaththurai nirvaagigal phone number.pdf* | `prisma/data/leadership.ts` |
| Portraits and logo | Supplied images | `public/images/` |

Notes from the import:

- Names and numbers are verbatim. Rows with two numbers were checked against the rendered PDF: #31 Mayiladuthurai, #40 Salem Central and #61 Tirunelveli East each have two numbers; #69 Vilupuram South lists two names ("Suresh/ Muthukumar") against one number.
- The office-bearer PDF is in Tamil. English transliterations were added on 27 Nov 2026 and can be corrected in *Leadership*.
- Phone numbers were approved for publication on 27 Nov 2026 and are public. Hidden numbers (per record, or in bulk under *District organisers* / *Leadership*) are never sent to the browser.

### District map

`src/data/tn-districts.json` holds simplified SVG outlines generated from `geojson/states/tamil-nadu.geojson` in [udit-001/india-maps-data](https://github.com/udit-001/india-maps-data) at commit `2884453`. That repository states no licence. The file has 37 districts: Mayiladuthurai (created in 2020) is drawn within Nagapattinam, and the map shows both units together. To use official boundaries (e.g. from TNGIS), regenerate this file with the same `{ name, d, cx, cy }` shape. Each organiser's **District on the map** field (admin) controls where the unit appears. It defaults from the unit name via `src/lib/districts.ts`. Chengalpattu has no unit in the source list.

## Content that still needs official input

- *About* text (Settings → About content) restates only what the supplied documents establish. Replace it with approved wording.
- Office address, phone, email, map and social links are empty and stay hidden until entered (Settings → Contact & social).
- Activities, news, resources and gallery start empty. Each public page shows a clear empty state, and the homepage hides a section until it has published content.

## Notifications, sharing and site pages

- **Enquiry emails:** with `SMTP_URL` set and an office email entered under Settings → Contact, every contact-form message is also emailed to the office (Reply-To is the visitor's address). Without SMTP, messages are only stored in Admin → Messages and nothing is written to the server log.
- **Share cards:** links shared on WhatsApp, Facebook or X show a generated card (`src/lib/og.tsx`): a site-wide one, and one per news article and activity without a photograph. An item's own photograph is used when it has one.
- **Privacy notice:** `/privacy` (bilingual) describes exactly what the site collects. Update `src/app/(site)/privacy/page.tsx` if you add analytics, newsletters or anything else that collects data.
- **Web app manifest and icons:** `src/app/manifest.ts` and `public/icons/`, generated from the supplied logo.
- **Sourced content:** `prisma/sourced-content.ts` adds the press-sourced activity and news items and the portrait album. It is safe to re-run.

## Roles

| Role | Can manage |
| --- | --- |
| Editor | Activities, news, resources, gallery |
| Administrator | + Leadership, district organisers, messages, website settings |
| Super administrator | + Users & roles, audit log, backups |

## Security

- Passwords hashed with bcrypt (cost 12). Minimum 12 characters with mixed case and a number.
- Sessions are random 256-bit tokens in an `HttpOnly`, `SameSite=Lax` cookie (`Secure` in production). Only a SHA-256 hash is stored in the database. Expiry is 12 hours, sliding.
- Accounts lock for 15 minutes after 5 failed sign-ins, and sign-in is rate-limited per IP and per email.
- Every admin page and server action checks the session and role on the server (`requireUser`). The middleware is only a first redirect.
- Password reset uses single-use, one-hour tokens (stored hashed). Without `SMTP_URL` the link is written to the server log, and super administrators can also issue links from *Users & roles*.
- Uploads are checked by magic bytes, not extension: JPEG/PNG/WebP up to 10 MB, PDF up to 25 MB. Images are re-encoded to WebP with metadata stripped. Files get random names and are served with `nosniff`; PDFs are sandboxed.
- Contact form: honeypot field, signed time token, per-IP rate limit and Zod validation on the server.
- CSV export neutralises spreadsheet formulas. Admin links accept only `/…` or `https://…`.
- Security headers: `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff`, referrer and permissions policies. `/admin` is `noindex` and `no-store`.
- The audit log records sign-ins, failed sign-ins and every create, update, publish, delete, import, export, setting change and backup.

## Production deployment

1. **Database**: in `prisma/schema.prisma` set `provider = "postgresql"`, set `DATABASE_URL` to your PostgreSQL instance, then run `npx prisma db push && npm run db:seed`. The schema is portable as written.
2. **Storage**: set `STORAGE_DIR` to a persistent volume. To use S3/GCS instead, replace the three functions in `src/lib/storage.ts`; callers only use the returned URL.
3. Set `SITE_URL` to the public origin (used for the sitemap, Open Graph and reset links), plus `SMTP_URL` / `MAIL_FROM`.
4. `npm run build && npm start` behind HTTPS.
5. **Backups**: for SQLite, use *Settings → Create backup now* or `npm run backup` (database plus uploads). For PostgreSQL, use `pg_dump -Fc`. Schedule them daily and keep copies off the server.

The rate limiter is in-process. For more than one app instance, back it with Redis.

## Project layout

```
prisma/                 schema, seed, source data
src/app/(site)/         public pages + site.css
src/app/admin/(auth)/   sign-in, forgotten password, reset
src/app/admin/(panel)/  dashboard and all management screens
src/app/admin/actions/  server actions (auth, content, organisers, settings, users)
src/app/media/          serves uploaded files
src/components/         site and admin components
src/lib/                auth, db, storage, i18n, settings, validation helpers
```
