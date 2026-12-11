Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a OneDrive folder. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Copy `tasks.html` to a OneDrive folder at work, open it in Edge, Choose folder, Start a new task list.
- Ideas raised 2026-12-11, not decided: tidying old completed tasks, a flagged-email habit, export/backup. Pick what to build next.

## In progress

## Ready

- Nit (qa-peer round 6): a task whose list no longer exists is counted in the sidebar but not shown. Only a hand edit causes it.
- Nit (qa-peer round 5): the conflict gate says "unsaved edits" when the file appears just before "Start a new task list"; the status bar can be blank or stale while a gate shows.

## Done

- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
