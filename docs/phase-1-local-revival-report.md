# Phase 1: Legacy Local Revival Report

## Objective

Try to boot the legacy app locally, identify hard blockers, and define the minimum path to a stable local-first migration workflow.

## What Was Verified

- Repository is a legacy React 15 + MobX + Apollo + Webpack 1 frontend.
- Current production data backend in config points to Graphcool:
  - `https://api.graph.cool/simple/v1/ciyoxm7ye440i0120vnsq0yor`
- Auth0 and Strava endpoints are reachable.
- Graphcool host no longer resolves, so legacy data reads/writes cannot work as-is.

## Local Boot Attempt Results

### 1) Install with current `package.json`

- `npm install` fails dependency resolution due to incompatible major versions:
  - `webpack@1.x`
  - `webpack-cli@3.x`
  - `webpack-dev-server@>=3.1.11`

### 2) Install with legacy peer bypass

- `npm install --legacy-peer-deps` installs, but runtime boot fails with webpack tooling mismatch.

### 3) Start dev server

- `npm start` fails with:
  - `TypeError: validateSchema is not a function`
- Root cause: `webpack-cli@3` expects webpack 4-era behavior, but project is webpack 1.

### 4) Compatibility patch applied in Phase 1

- Pinned legacy-compatible dev server:
  - `webpack-dev-server: 1.16.5`
- Removed incompatible explicit `webpack-cli` dependency.
- Corrected obsolete Sass package declaration:
  - `sass` -> `node-sass`

### 5) Reinstall after patch

- Install fails at `node-sass` build on this environment (`node v22`, `arm64`, old `node-gyp`/python2 expectations).
- This is a platform/runtime compatibility issue, not a code logic bug.

## Current Conclusion

The legacy app is **not realistically runnable on this machine stack (Node 22 + arm64)** without heavy compatibility workarounds.

Main blockers:

1. Dead Graphcool backend endpoint.
2. Webpack 1 + old loader ecosystem.
3. `node-sass` native build incompatibility on modern Node/arm64.

## Practical Local Options

### Option A (recommended): Move directly to modern local app

Build a Next.js + Tailwind + Prisma app locally and port features incrementally, while preserving domain behavior.

Why:

- Fastest path to a working local demo.
- Avoids brittle native-toolchain archaeology.
- Aligns with portfolio-first goal.

### Option B: Legacy-forensics container (if needed for UI/reference)

Run old app in an x64 Linux container with old Node (10/12), Python2, and compatible native tooling.

Notes:

- Still blocked by dead Graphcool unless a local GraphQL compatibility backend is created.
- Useful only for reference screenshots/behavior capture, not as a long-term base.

## Phase 1 Deliverables Completed

- Legacy run feasibility assessed with live install/start attempts.
- Dependency mismatch and platform constraints confirmed.
- Initial package compatibility corrections applied to support legacy tooling analysis.
- Clear go-forward recommendation prepared for local-first migration work.

## Recommended Immediate Next Step

Start the modern app foundation:

1. `next` + `tailwind` + `typescript` scaffold.
2. Prisma schema for core entities (`User`, `Group`, `Dash`, `Membership`, `Pledge`, `Invitation`).
3. Seeded local data and auth stub/dev mode so core screens are demoable before external integrations.
