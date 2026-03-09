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

Upcoming phases will add Auth.js, Strava sync, scoring engine, and payment workflow.
