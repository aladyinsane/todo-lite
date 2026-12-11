Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a OneDrive folder. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Copy `tasks.html` to a OneDrive folder at work, open it in Edge, Choose folder, Start a new task list.
- Merge round 2? PR https://github.com/aladyinsane/todo-lite/pull/1 (qa-peer passed; its one should-fix is fixed, a1ea651).

## In progress

Round 2 (2026-12-11), branch `round2` in `C:\dev\todo-lite-wt\round2`. Lauren OK'd the steps. Steps 1 (0232393, with `docs/copilot-prompts.md`) 2 (615ffd9) and 3 (33cc9fd) done; step 4: qa-peer passed with one fix (a1ea651), PR #1 open:
1. Archive button: shows only when Completed is open. "Archive tasks completed over 30 days ago" moves them to `archive-<year>.json` in the same folder (added to, never overwritten), after a confirm with the count. The archive is written before `tasks.json`, so a failed write loses nothing. Check: screenshot, then you click it in the pane.
2. Backups: keep the last 14 days of `backups\tasks-*.json`, delete older ones (only files matching that name). Check: a test folder with 20 old backups ends with 14.
3. Search: a box at the top of the sidebar. Matches title, steps and notes, ignoring case. Results grouped by list like a tag view, completed matches in Completed. Esc clears it. Check: screenshot of a search.
4. Check and merge: README updated, a fresh qa-peer, then a PR to `main`. Check: the qa-peer result and the PR link; you say merge.

## Ready

- Nits (qa-peer round 2): archive year uses UTC (a task done late on 31 Dec can go to next year's file); leaving search with Esc keeps the detail pane on a task not in the view; prune failures log as "Backup failed".
- Nit (qa-peer round 6): a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Nit (qa-peer round 5): the conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
