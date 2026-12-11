**Parent context:** `../CLAUDE.md`

# reference

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Reference pages for the Ark Nova course: quick lookups, not chapters. They are linked from the course landing page.

## Key Files

| File               | Description                                                              |
| ------------------ | ------------------------------------------------------------------------ |
| `cheat-sheet.html` | Cheat Sheet: one-page summary of play                                    |
| `glossary.html`    | Glossary of Ark Nova game terms. This is not the repo-root `GLOSSARY.md` |
| `icons.html`       | Icon Reference: what each game icon means                                |

## For AI Agents

### Working In This Directory

- Keep the filenames without an `NN-chN-` prefix. `build.py` reads only `lessons/*.html` as chapters, so a prefix here would be misread.
- Link shared assets with `../../assets/`; never copy them into this folder.

### Testing Requirements

- From the repo root: `uv run build.py --check`.

## Dependencies

### Internal

- `../../assets/` (lesson.css, shell.js), linked by relative path.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
