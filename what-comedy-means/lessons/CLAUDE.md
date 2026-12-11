**Parent context:** `../CLAUDE.md`

# lessons

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Chapter pages for the What Comedy Means course, in reading order.

## Key Files

| File                                    | Description                          |
| --------------------------------------- | ------------------------------------ |
| `01-ch1-the-shape-before-the-joke.html` | Chapter 1: The Shape Before the Joke |
| `02-ch2-laughter-needs-permission.html` | Chapter 2: Laughter Needs Permission |
| `03-ch3-kant-the-rule-you-act-on.html`  | Chapter 3: Kant: The Rule You Act On |
| `04-ch4-the-bill.html`                  | Chapter 4: The Bill                  |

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
