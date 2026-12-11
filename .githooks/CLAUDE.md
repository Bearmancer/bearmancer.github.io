**Parent context:** `../CLAUDE.md`

# .githooks

**Generated:** 2026-12-11 · **Updated:** 2026-12-11

## Purpose

Git hook scripts for this repository. The one hook here formats the project before every commit.

## Key Files

| File         | Description                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------- |
| `pre-commit` | Runs `dprint fmt` over the project, then re-stages only the files the commit already staged |

## For AI Agents

### Working In This Directory

- Do not edit the hook. Changes to hooks need the owner's approval.
- `dprint fmt` runs project-wide, so a commit can rewrite unrelated working-tree files. Check `git status` before and after each commit.

### Testing Requirements

- Commit one explicit path (`git commit -m <msg> -- <path>`), then run `git show --stat HEAD` to confirm only that path changed.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
