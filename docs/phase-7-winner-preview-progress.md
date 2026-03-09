# Phase 7: Winner Preview and Tie-Break Messaging

## Goal

Improve winner transparency before finalization by showing live standings and explicit tie-break behavior.

## Implemented

- Added winner preview panel for active dashes on group detail page.
- Shows ranked live standings using snapshots attached to the active dash.
- Added tie detection for first place and user-facing message when tie exists.
- Documented tie-break rule in UI:
  - highest score
  - earliest group join date
  - deterministic user id fallback
- Updated finalization logic to use the same tie-break rule.

## Notes

- Preview and finalization now align, reducing “surprise winner” outcomes.
