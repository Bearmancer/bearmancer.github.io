**Parent context:** `../CLAUDE.md`

# lessons

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Chapter pages for the Ai Debt Yields Eisman course, in reading order.

## Key Files

| File                                                         | Description                                               |
| ------------------------------------------------------------ | --------------------------------------------------------- |
| `01-ch1-corporate-earnings-divergence.html`                  | Chapter 1: Corporate Earnings Divergence                  |
| `02-ch2-the-ai-infrastructure-debt-problem.html`             | Chapter 2: The AI Infrastructure Debt Problem             |
| `03-ch3-united-states-debt-and-global-sovereign-yields.html` | Chapter 3: United States Debt and Global Sovereign Yields |
| `04-ch4-the-french-sovereign-debt-crisis.html`               | Chapter 4: The French Sovereign Debt Crisis               |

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
