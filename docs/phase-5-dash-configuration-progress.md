# Phase 5: Dash Configuration Progress

## Goal

Add practical dash setup capability so groups can create period/race challenges directly in the rebuilt UI.

## Implemented

- Added `createDashAction` server action.
- Added owner-only Create Dash form on group detail page:
  - title
  - kind (`PERIOD` / `RACE`)
  - metric (`MILES` / `MINUTES`)
  - starts/ends datetime
  - optional race name
- Added recent dashes list to group detail page.

## Notes

- In local portfolio mode, the first seeded user remains the acting identity.
- On auth integration, this should switch to session-based owner checks.
