**Parent context:** `../CLAUDE.md`

# lessons

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Chapter pages for the Cannabis course, in reading order.

## Key Files

| File                            | Description                  |
| ------------------------------- | ---------------------------- |
| `01-ch1-cannabis.html`          | Chapter 1: Cannabis          |
| `02-ch2-psilocybin.html`        | Chapter 2: Psilocybin        |
| `03-ch3-mdma.html`              | Chapter 3: MDMA              |
| `04-ch4-ketamine.html`          | Chapter 4: Ketamine          |
| `05-ch5-lsd.html`               | Chapter 5: LSD               |
| `06-ch6-ibogaine.html`          | Chapter 6: Ibogaine          |
| `07-ch7-dmt-and-ayahuasca.html` | Chapter 7: DMT and ayahuasca |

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
