**Parent context:** `../CLAUDE.md`

# ark-nova

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Published course "Ark Nova" (subject Board gaming): a landing page, nine chapters and three reference pages.

## Key Files

| File         | Description                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------- |
| `index.html` | Course landing page with chapter and reference lists linking to `lessons/` and `reference/` |

## Subdirectories

| Directory    | Purpose                                                                   |
| ------------ | ------------------------------------------------------------------------- |
| `lessons/`   | Nine chapter pages named `NN-chN-slug.html` (see `lessons/CLAUDE.md`)     |
| `reference/` | Cheat sheet, game glossary and icon reference (see `reference/CLAUDE.md`) |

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
