# Dash 4 Cash (Modern App)

Next.js + Tailwind + Prisma foundation for the Dash 4 Cash rebuild.

## Tech Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Prisma ORM
- PostgreSQL

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env vars:

```bash
cp .env.example .env
```

3. Start a local Postgres database.

Use any local Postgres setup you prefer. Default connection string in `.env` is:

```bash
postgresql://postgres:postgres@localhost:5432/dash4cash?schema=public
```

4. Apply schema and generate Prisma client:

```bash
npm run db:migrate
```

5. Seed demo data:

```bash
npm run db:seed
```

6. Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Restart Later (Quick Resume)

From repo root:

```bash
git checkout modern-next-tailwind
podman start dash4cash-postgres
cd next-app
npm install
npm run dev
```

If the DB container does not exist:

```bash
podman run --name dash4cash-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=dash4cash \
  -p 5432:5432 \
  -d docker.io/library/postgres:16
```

Then verify:

- `http://localhost:3000`
- `http://localhost:3000/login`
- `http://localhost:3000/api/health`

## Local Login (Portfolio Mode)

- Visit [http://localhost:3000/login](http://localhost:3000/login)
- Pick one of the seeded users to start a session.
- In this phase, auth-aware actions use session identity when present.

## Useful Commands

- `npm run db:generate` - generate Prisma client
- `npm run db:migrate` - create/apply migration in dev
- `npm run db:push` - push schema without migration files
- `npm run db:seed` - load portfolio demo data
- `npm run lint` - run lint checks

## Current Scope

This phase includes:

- Domain schema for users, groups, memberships, dashes, activity snapshots, invitations, and pledges.
- Seeded local dataset to support portfolio/demo development.
- Health endpoint at `/api/health`.

Auth.js scaffold is now in place for local session-based identity. Upcoming phases focus on strict auth enforcement, Strava sync, and payment workflow.
