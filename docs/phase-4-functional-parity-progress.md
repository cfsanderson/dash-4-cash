# Phase 4: Functional Parity Progress (Initial)

## Goal

Start restoring interactive behavior from the legacy app while keeping the modern Next.js architecture.

## Implemented

- Added server actions for core group interactions:
  - `createGroupAction`
  - `createInvitationAction`
- Wired create-group form on `/mygroups`.
- Wired invite-member form on `/mygroups/[id]`.
- Added recent invitations list on group detail pages.
- Updated legacy action button component to support submit behavior.
- Added group ownership controls:
  - owner can delete group
  - non-owner member can leave group
  - controls are available on list and detail pages

## Notes

- Actions currently use the first seeded user as the acting user (portfolio/local mode).
- Once auth is integrated, these actions should use session-based identity instead.
