# Phase 3: UI Parity Progress (Initial Pass)

## Goal

Move the modern app toward the look and flow of the legacy Dash 4 Cash frontend so iteration can continue from familiar screens.

## Implemented in this pass

- Added shared site chrome:
  - `next-app/src/components/site-chrome.tsx`
- Updated homepage to feel closer to legacy product messaging and structure:
  - hero + mission copy
  - donate/track cards
  - status and dashboard counters
- Added `Profile` page backed by seeded Prisma data:
  - donation totals
  - basic stats cards
- Added `My Groups` list page and group detail page:
  - member count
  - group view route
  - simple leaderboard block
- Added placeholder informational pages so nav links are functional:
  - `about`, `contact`, `help`
- Brought legacy palette tokens into global CSS for continuity.
- Added first visual polish pass:
  - stronger typography hierarchy and uppercase headings
  - updated gradient headers and card depth
  - profile stat progress bars and goal indicators
  - richer home content sections to better mirror legacy product narrative
- Added component-level parity primitives:
  - animated legacy-style action button treatment
  - donations panel composition
  - reusable stats table block
  - reusable leaderboard rows with progress bars
- Added homepage section parity flow:
  - `What Is`, `Donate`, `Dash`, `Track`, and `Ready` landing sections
  - anchor-based navigation links in site header
  - smooth scrolling behavior for section jumps

## Data and routes now available

- `/`
- `/profile`
- `/mygroups`
- `/mygroups/[id]`
- `/help`
- `/about`
- `/contact`
- `/api/health`

## Notes

- This is intentional parity scaffolding, not final visual polish.
- Next passes should port detailed typography, spacing rhythms, and section-level styling from the legacy SCSS.
