Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a OneDrive folder. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Try one list drag in the pane (localhost:8769/tasks.html?test), then merge round 3 (PR #4): https://github.com/aladyinsane/todo-lite/pull/4
## In progress

Round 3 (2026-12-12), branch `round3` in `C:\dev\todo-lite-wt\round3`. Lauren OK'd the steps and added a tab icon. Step 1 and the icon (76ecb2d) step 2 (105f6d6), step 3 (6f3e282) done; step 4: qa-peer passed, fixes in, PR #4 open; resizable detail pane added (72e9f25), qa-peer passed, its fix in; due tasks can be taken off My Day for today (8dd460d), qa-peer passed, re-dating brings it back; one My Day label (33a4b64):
1. Due today or overdue tasks show in My Day automatically (open tasks only). Worked out when shown; nothing is written to the file. Check: screenshot of My Day with one due-today and one overdue task you never added.
2. Steps editable: click a step's text to edit it; Enter or clicking away saves, Esc cancels, emptying it keeps the old text. Check: you edit a step in the pane.
3. Reorder lists: drag a list up or down in the sidebar; the order is saved. Check: you drag one in the pane.
4. Check and merge: README, a fresh qa-peer, then a PR. Check: the qa-peer result and the PR link; you say merge.


## Ready

- Nits (qa-peer round 2): archive year uses UTC (a task done late on 31 Dec can go to next year's file); leaving search with Esc keeps the detail pane on a task not in the view; prune failures log as "Backup failed".
- Nit (qa-peer round 6): a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Nit (qa-peer round 5): the conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-12: Moved to a local folder at work with a OneDrive backup folder (Lauren: "smooth enough").
- 2026-12-12: PR #3 merged (15091a4, Lauren: "yes please merge"): tasks.json in a local folder, daily backup to a chosen (OneDrive) folder, 3 days kept, written in the background. Branch and worktree deleted.
- 2026-12-12: PR #2 merged (33641c6, Lauren: "go ahead and merge it"): timestamp-only changes no longer show Load/Keep. Branch and worktree deleted.
- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
