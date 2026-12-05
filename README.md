# Practice Minute

Practice Minute is a practice stand for one weekly minute target and the sittings you actually sat. Each sitting stores an instrument, a piece title, and whole minutes. PRACTICE_GAP compares the Monday-to-Sunday sum with the target and files one sentence.

When the sum is under the target, the filed line is `Short of the minutes you set by <n>.` When the sum is at or over the target, the filed line is `The minutes you set are in.` The install flag is `gapEnabled`. While it is off, a due job finishes and leaves the previous line unchanged.

The seeded player target is 40. This week is piano, Scale in C, 25 and piano, River theme, 10. The sum is 35. The filed line is `Short of the minutes you set by 5.`

The sheet is cream manuscript paper on a walnut stand, with a dark theme for night practice. There is no checkout, no email delivery, no file upload, and no live model. The job queue is a database table. Run it with `npm run jobs` or the button on the admin jobs screen.

Website: https://imrandev.bd

## Features

- **Weekly minute target.** Each account holds one whole-number target. New players start at 40. Changing the target asks PRACTICE_GAP to file every week that already has sittings.
- **Sittings.** Instrument, piece title, minutes, and a calendar date. Clerks can log a sitting for another person. Players see their own rows.
- **PRACTICE_GAP.** The only job type. It writes “Short of the minutes you set by” the difference, or “The minutes you set are in.” The same queue runs from the admin button and from npm run jobs.
- **gapEnabled.** An install flag. Off means a due job skips and leaves the filed line where it was. The registrar changes it. Clerks can read it.
- **Repertoire.** The desk rolls sittings up by instrument and piece so you can see where the minutes went without leaving the stand.
- **CSV.** Sittings and filed weeks export as CSV. Players receive their own rows. Clerks and the registrar receive the stand.
- **Roles.** Registrar, clerk, and player. Staff cannot edit roles or delete users. Those refusals are enforced in the server actions.
- **Light and dark.** Cream sheet by day, walnut night by choice. The toggle stores the preference in this browser.
- **Journal.** Published notes on the target, the sitting, the filed line, the flag, and the roles. Drafts stay in admin until they are published.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Middleware guards the desk, admin, and CSV routes. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those refusals are in the server actions.

## Setup

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Copy `.env.example` to `.env` if you are starting from a clean checkout. `JWT_SECRET` must be at least 32 characters. `DATABASE_URL` points at the SQLite file beside the Prisma schema.

## Scripts

- `npm run dev` starts the app
- `npm run build` generates the Prisma client and builds Next.js
- `npm run lint` runs ESLint
- `npm run jobs` processes pending PRACTICE_GAP rows
- `npm run db:seed` reloads the stand, the worked week, the journal, and the plans

## Roles

| Role | Account | What they can do |
| --- | --- | --- |
| Registrar (ADMIN) | admin@practiceminute.test | Roles, deletes, gapEnabled, the full register |
| Clerk (STAFF) | staff@practiceminute.test | Sittings, jobs, journal, messages. Cannot edit roles or delete users |
| Player (USER) | user@practiceminute.test | Own target, own sittings, own filed lines, own CSV |

Passwords: `Admin12345!`, `Staff12345!`, `User12345!`.

## Public site, desk, and admin

The public site covers the stand, the worked week, pieces, features, pricing labels, a journal, FAQ, contact, privacy, terms, accessibility, and a disclaimer. The desk holds this week, sittings, the target, filed weeks, repertoire, CSV export, and the account. Admin holds sittings, targets, gap lines, people, the job queue, the journal, messages, plans, the audit log, and settings.

Error handling uses `error.tsx`, `global-error.tsx`, `/server-error`, and `/forbidden`. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
