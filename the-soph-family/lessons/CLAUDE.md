**Parent context:** `../CLAUDE.md`

# lessons

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Chapter pages for The Soph Family course, in reading order.

## Key Files

| File                           | Description                                            |
| ------------------------------ | ------------------------------------------------------ |
| `01-ch1-the-root.html`         | Chapter 1: The Root: a Greek Word Nobody Can Place     |
| `02-ch2-two-branches.html`     | Chapter 2: Two Branches From One Root                  |
| `03-ch3-teacher-to-cheat.html` | Chapter 3: The Agent Branch: Teacher, Cheat, Sophomore |
| `04-ch4-wisdom-suffix.html`    | Chapter 4: The Quality Branch: Wisdom as a Suffix      |
| `05-ch5-three-sophys.html`     | Chapter 5: Three Words Wearing One Spelling            |
| `06-ch6-the-whole-map.html`    | Chapter 6: The Whole Map                               |

## For AI Agents

### Working In This Directory

- Name every chapter `NN-chN-slug.html`. `build.py` exits on any other name, and the number sets the order and the "N ·" prefix in the hub.
- Link shared assets with `../../assets/`; never copy them into this folder.
- After adding, removing or renaming a chapter, run `uv run build.py` from the repo root.

### Testing Requirements

- From the repo root: `uv run build.py --check`.

## Dependencies

### Internal

- `../../assets/` (lesson.css, shell.js, course-index.js), linked by relative path.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
