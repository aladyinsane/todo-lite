Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to OneDrive. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

## In progress

- Round 4 from Lauren's feedback (2026-12-14), as v4, on branch `round4` (Lauren: "Yes, start round 4"). Step 3: PR #5 is open; a fresh qa-peer is re-checking the nit 1 fix (393d442), then merge on Lauren's OK (set the version date to the merge date). Step 2 done: a fresh qa-peer passed all five boxes in headless Edge, with two nits (a list drag doesn't clear a stale task drag; a short mouse drag on a row no longer selects it). Step 1 is built (42447c7, not pushed): long titles wrap in the detail pane; drag a task onto a sidebar list to move it; "v4 · 2026-12-14" at the bottom of the sidebar. Check: open `tasks.html?test`, paste a long title, drag a task to another list, look at the sidebar footer. Step 3: PR, merge on Lauren's OK (set the version date to the merge date).

## Ready

- Fix three qa-peer nits from round 2. The archive year uses UTC (a task done late on 31 Dec can go to next year's file); leaving search with Esc keeps the detail pane on a task not in the view; prune failures log as "Backup failed".
- Fix a qa-peer nit from round 6: a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Fix two qa-peer nits from round 5. The conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-13: Round 3 merged (PR #4, 45a283b, Lauren: "looks good. please merge"): due and overdue tasks in My Day (removable for today), editable steps, list reorder, resizable detail pane, tab icon. qa-peer passed each part; the last label tweak (33a4b64) was not re-checked. Branch and worktree deleted.
- 2026-12-12: Moved to a local folder at work with a OneDrive backup folder (Lauren: "smooth enough").
- 2026-12-12: PR #3 merged (15091a4, Lauren: "yes please merge"): tasks.json in a local folder, daily backup to a chosen (OneDrive) folder, 3 days kept, written in the background. Branch and worktree deleted.
- 2026-12-12: PR #2 merged (33641c6, Lauren: "go ahead and merge it"): timestamp-only changes no longer show Load/Keep. Branch and worktree deleted.
- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
