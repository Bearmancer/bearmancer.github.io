# bearmancer.github.io

Static GitHub Pages site; layout in `docs/adr/0001-site-structure.md`.

## Agent skills

### Issue tracker

Issues and specs are GitHub issues on `Bearmancer/bearmancer.github.io`, managed with `gh`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`).

### Domain docs

Decisions are ADRs in `docs/adr/` (site structure: `docs/adr/0001-site-structure.md`). Glossary: `GLOSSARY.md`.

## Subdirectories

| Directory                | Purpose                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `.githooks/`             | Git pre-commit hook that runs `dprint fmt` (see `.githooks/CLAUDE.md`)                        |
| `ai-debt-yields-eisman/` | Published course on AI debt and sovereign yields (see `ai-debt-yields-eisman/CLAUDE.md`)      |
| `answers/`               | Short findings and noindex verdict pages (see `answers/CLAUDE.md`)                            |
| `ark-nova/`              | Published course on the Ark Nova board game (see `ark-nova/CLAUDE.md`)                        |
| `assets/`                | Shared stylesheet, reader script and generated course feed (see `assets/CLAUDE.md`)           |
| `cannabis/`              | Published course on cannabis and psychoactive substances (see `cannabis/CLAUDE.md`)           |
| `docs/`                  | Project documentation and ADRs (see `docs/CLAUDE.md`)                                         |
| `hitler-vienna-years/`   | Published course on the Vienna years (see `hitler-vienna-years/CLAUDE.md`)                    |
| `kant-ethics/`           | Published course on Kant and rival ethics (see `kant-ethics/CLAUDE.md`)                       |
| `the-soph-family/`       | Published course on the etymology of the "soph" word family (see `the-soph-family/CLAUDE.md`) |
| `vietnam-deja-vu/`       | Published course on Vietnam history (see `vietnam-deja-vu/CLAUDE.md`)                         |
| `what-comedy-means/`     | Published course on the philosophy of comedy (see `what-comedy-means/CLAUDE.md`)              |
