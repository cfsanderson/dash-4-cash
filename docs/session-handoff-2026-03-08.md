# Session Handoff (2026-03-08)

## Branch

- Active branch: `modern-next-tailwind`

## What Was Completed

- Legacy feasibility assessment and blockers documented.
- New modern app scaffolded in `next-app` with Next.js + Tailwind + Prisma.
- Local PostgreSQL workflow established with migrations and seed data.
- UI parity passes completed for:
  - Home
  - Profile
  - My Groups
  - Group detail
- Functional parity added:
  - create group
  - invite member
  - delete group (owner)
  - leave group (member)
  - create dash (owner)
  - finalize dash + winner assignment (owner)
  - winner preview panel + tie-break messaging
- Auth scaffold added with Auth.js:
  - `/api/auth/[...nextauth]`
  - `/login` page (seeded user credentials login)
  - session-aware identity helper (`getActingUser`)

## Quick Restart Checklist

1. Ensure branch:

```bash
git checkout modern-next-tailwind
```

2. Start Postgres container:

```bash
podman start dash4cash-postgres
```

If container does not exist yet:

```bash
podman run --name dash4cash-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=dash4cash \
  -p 5432:5432 \
  -d docker.io/library/postgres:16
```

3. Start app:

```bash
cd next-app
npm install
npm run dev
```

4. Open:

- `http://localhost:3000`
- `http://localhost:3000/login`
- `http://localhost:3000/api/health`

## Next Suggested Work

- Enforce strict auth (remove seeded fallback, protect routes/actions).
- Start Strava OAuth/token persistence path.
- Add payout/disbursement workflow after winner finalization.
