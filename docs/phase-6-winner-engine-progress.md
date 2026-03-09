# Phase 6: Winner Engine Scaffold Progress

## Goal

Introduce a practical first-pass winner workflow so active dashes can be finalized from the UI.

## Implemented

- Added `finalizeDashAction` server action.
- Added owner-only **Finalize Dash** button for active dashes on group detail pages.
- Finalization behavior now:
  - computes scores from `ActivitySnapshot` records attached to the dash
  - uses dash metric (`MILES` or `MINUTES`) to select winner
  - updates dash status to `COMPLETED`
  - stores `winnerUserId`
  - stores `finalizedAt`
- Updated group UI to show winner when available.

## Notes

- This is a local-first scaffold and assumes snapshots are already associated to a dash.
- Next refinement should include tie-break rules, preview mode, and payout/disbursement integration.
