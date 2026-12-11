**Parent context:** `../CLAUDE.md`

# what-comedy-means

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Published course "What Comedy Means" (subject Philosophy): a landing page and four chapters on the shape, permission and rules of comedy, with Kant.

## Key Files

| File         | Description                                                     |
| ------------ | --------------------------------------------------------------- |
| `index.html` | Course landing page with the chapter list linking to `lessons/` |

## Subdirectories

| Directory  | Purpose                                                               |
| ---------- | --------------------------------------------------------------------- |
| `lessons/` | Four chapter pages named `NN-chN-slug.html` (see `lessons/CLAUDE.md`) |

## For AI Agents

### Working In This Directory

- Keep the `<h1>` and `<meta name="subject">` in each page; the hub generator reads both.
- After changing pages or the chapter list, run `uv run build.py` from the repo root. Never hand-edit the generated hub tables or `assets/course-index.js`.

### Testing Requirements

- From the repo root: `uv run build.py --check`.

## Dependencies

### Internal

- `../assets/` (lesson.css, shell.js, course-index.js), linked by relative path.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
