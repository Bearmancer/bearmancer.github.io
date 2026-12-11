**Parent context:** `../CLAUDE.md`

# lessons

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Chapter pages for the Ark Nova course, in reading order.

## Key Files

| File                                          | Description                                             |
| --------------------------------------------- | ------------------------------------------------------- |
| `01-ch1-the-whole-game-on-one-page.html`      | Chapter 1: The Whole Game on One Page                   |
| `02-ch2-your-turn-and-the-five-actions.html`  | Chapter 2: Your Turn and the Five Actions               |
| `03-ch3-cards-the-real-bottleneck.html`       | Chapter 3: Cards: The Real Bottleneck                   |
| `04-ch4-building-your-zoo.html`               | Chapter 4: Building Your Zoo                            |
| `05-ch5-association-sponsors-reputation.html` | Chapter 5: Association, Sponsors, Reputation            |
| `06-ch6-scoring-flatlined.html`               | Chapter 6: Scoring, Flatlined                           |
| `07-ch7-at-the-table.html`                    | Chapter 7: At the Table: Setup, Player Counts, and Solo |
| `08-ch8-playing-the-hand-youre-dealt.html`    | Chapter 8: Playing the Hand You're Dealt                |
| `09-ch9-marine-worlds-in-five-minutes.html`   | Chapter 9: Marine Worlds in Five Minutes                |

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
