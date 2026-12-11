**Parent context:** `../CLAUDE.md`

# kant-ethics

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Published course "Kant and the Rivals of Ethics" (subject Philosophy): a landing page and six chapters that set Kant against rival accounts of moral action.

## Key Files

| File         | Description                                                     |
| ------------ | --------------------------------------------------------------- |
| `index.html` | Course landing page with the chapter list linking to `lessons/` |

## Subdirectories

| Directory  | Purpose                                                              |
| ---------- | -------------------------------------------------------------------- |
| `lessons/` | Six chapter pages named `NN-chN-slug.html` (see `lessons/CLAUDE.md`) |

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
