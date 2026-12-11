**Parent context:** `../CLAUDE.md`

# adr

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Architecture decision records for the site. Each record is a numbered markdown file (`NNNN-slug.md`) with status, context, decision and consequences.

## Key Files

| File                     | Description                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0001-site-structure.md` | Accepted. One directory per published piece behind a hub index; pages are the only source of truth; `build.py` generates the hub and `assets/course-index.js`; noindex verdict pages stay off the hub |

## For AI Agents

### Working In This Directory

- Add a new decision as the next `NNNN-slug.md`.
- Change a decision by rewriting its ADR in place, and every other doc that states it. Do not append an amendment or addendum.
- Keep plans and drafts out of the repo; only published artifacts are tracked (see `0001-site-structure.md`).

### Testing Requirements

- Docs only. Check that any file an ADR names still exists.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
