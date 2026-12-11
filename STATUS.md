Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a OneDrive folder. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Merge PR #2 (OneDrive timestamp fix)? https://github.com/aladyinsane/todo-lite/pull/2

## In progress

- Load/Keep screen at work (2026-12-11): OneDrive moves the timestamp without changing the text. Fix: compare text when the timestamp moves (branch `same-content`, 10c1ba7). qa-peer passed; its should-fix and nit fixed and tested in the pane. PR #2 open. Lauren uses one laptop; staying on OneDrive.

## Ready

- Nits (qa-peer round 2): archive year uses UTC (a task done late on 31 Dec can go to next year's file); leaving search with Esc keeps the detail pane on a task not in the view; prune failures log as "Backup failed".
- Nit (qa-peer round 6): a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Nit (qa-peer round 5): the conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
