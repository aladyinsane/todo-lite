Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a OneDrive folder. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Merge PR #3 (local folder, backups to a chosen folder)? https://github.com/aladyinsane/todo-lite/pull/3 Then move tasks.json to a local folder and choose a OneDrive backup folder.
## In progress

- Backups to a chosen folder (2026-12-12): tasks.json moves to a local folder (Lauren: sync conflicts); the daily backup goes to a OneDrive folder she picks once, 3 days kept (Lauren chose B and 3). Branch `backup-folder`; qa-peer passed with 2 should-fix, both fixed and tested in the pane. PR #3 open.

## Ready

- Nits (qa-peer round 2): archive year uses UTC (a task done late on 31 Dec can go to next year's file); leaving search with Esc keeps the detail pane on a task not in the view; prune failures log as "Backup failed".
- Nit (qa-peer round 6): a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Nit (qa-peer round 5): the conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-12: PR #2 merged (33641c6, Lauren: "go ahead and merge it"): timestamp-only changes no longer show Load/Keep. Branch and worktree deleted.
- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
