# Phase 8: Auth Scaffold Progress

## Goal

Replace hardcoded “first seeded user” assumptions with session-aware identity for local development and future Strava auth.

## Implemented

- Added Auth.js (`next-auth`) configuration with:
  - Credentials provider for local demo login (seeded user email)
  - Optional Strava provider when env vars are set
- Added auth route handler:
  - `/api/auth/[...nextauth]`
- Added `/login` page with one-click seeded user login options.
- Added session-aware site header login/logout links.
- Introduced `getActingUser()` helper:
  - uses authenticated session email when available
  - falls back to first seeded user in portfolio mode
- Updated group/profile/dashboard queries and server actions to use `getActingUser()`.

## Notes

- This keeps local iteration smooth while enabling a clean path to strict auth enforcement.
- Next step: remove fallback mode and enforce auth guards on protected pages/actions.
