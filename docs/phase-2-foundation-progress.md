# Phase 2: Foundation Progress

## Completed

- Created modern app scaffold in `next-app` (Next.js + TypeScript + Tailwind).
- Added Prisma ORM with a PostgreSQL datasource.
- Implemented initial domain schema:
  - `User`
  - `Group`
  - `Membership`
  - `Dash`
  - `ActivitySnapshot`
  - `Invitation`
  - `Pledge`
- Added seed script with demo users, group, active dash, snapshots, invitation, and pledges.
- Added reusable Prisma client helper in `src/lib/prisma.ts`.
- Added health endpoint at `GET /api/health`.
- Replaced starter page with a Phase 2 dashboard that reports DB-backed counts.
- Added local run and DB scripts in `next-app/package.json`.
- Added setup docs and env template in `next-app/README.md` and `next-app/.env.example`.
- Verified `npm run lint` and `npm run build` pass for `next-app`.

## Remaining to Run Locally

1. Start a local PostgreSQL instance at `localhost:5432` with db `dash4cash`.
2. Run:

```bash
cd next-app
npm run db:migrate
npm run db:seed
npm run dev
```

3. Open:
   - `http://localhost:3000`
   - `http://localhost:3000/api/health`

## Next Phase Candidates

- Add Auth.js + Strava OAuth.
- Build group listing and dash detail pages from the seeded schema.
- Add basic leaderboard queries and winner-calculation service.
