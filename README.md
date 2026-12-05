# Era Card

Era Card is a sepia-paper desk for one true short sentence and the year it belongs to. The year sits in the corner of the card. An admin writes the year and the sentence. A learner marks the card read. The desk does not invent the sentence.

READ_COUNT files how many cards are marked read. Unread cards stay on the shelf and add nothing. The flag `readEnabled` can pause filing without erasing cards. When the flag is off, the job records a skip and leaves the stored count unchanged.

The screen is sepia paper in the light theme and dark umber in the dark theme. A control in the header switches them.

Website: https://imrandev.bd

## Features

- **Year stamp.** Every card shows the year in the corner, in light sepia and in the dark theme.
- **One sentence.** The writer enters one short sentence that ends with a single period. The desk does not generate it.
- **Read mark.** A learner marks a card read or unread. The sentence is left alone.
- **READ_COUNT.** The job files how many cards are marked read. An office button and npm run jobs run the same worker.
- **readEnabled.** Turn the flag off and the job skips. The stored count stays where it was.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete users in the server actions.
- **CSV.** Signed-in readers can download the shelf. Staff and admin exports include writer and reader names.
- **Journal.** Real essays live in the journal and can be edited in the office.
- **Audit.** Sign-ins, card edits, read marks, and job runs are written to the audit log.
- **No extras.** No Redis, no outbound email, no checkout, no file upload, and no live model.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs passwords, and an HS256 JWT in an httpOnly cookie. Middleware protects the desk, the admin, and the CSV route. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those server actions check the role directly.

There is no Redis, no outbound email, no checkout, no file upload, and no live model.

## Local setup

```bash
npm install
npx prisma db push
npx prisma db seed
npm run jobs
npm run dev
```

Copy `.env.example` to `.env` if you are setting up a fresh machine. `JWT_SECRET` must be at least 32 characters. The database URL is `file:./dev.db`, which Prisma stores beside the schema as `prisma/dev.db`.

## Accounts

- Admin: admin@eracard.test / Admin12345!
- Staff: staff@eracard.test / Staff12345!
- Learner: user@eracard.test / User12345!

The seed writes three cards. Two are marked read: 1969, People landed on the Moon. 1955, The Montgomery bus boycott began. The third card is unread: 1989, The Berlin Wall opened. After READ_COUNT runs, the filed count is 2. `readEnabled` starts on. A second READ_COUNT job is left waiting for `npm run jobs` or the admin button.

## Jobs

Marking a card, saving a card, or removing a card enqueues READ_COUNT. The admin overview and the jobs page both have a button that enqueues the count if none is waiting, then runs due work. `npm run jobs` runs the same worker from the command line for jobs that are already queued.

If `readEnabled` is off, the job skips filing and leaves the stored count in place.

## Scripts

- `npm run dev` starts the app
- `npm run build` builds for production
- `npm run lint` runs ESLint
- `npm run jobs` processes due READ_COUNT jobs
- `npm run db:seed` loads the sample shelf

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
