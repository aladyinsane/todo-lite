Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to a `backups` folder next to it. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration; reminders left out. Copilot helps from the side: a separate "Break it down" agent that turns meeting notes into tasks and steps (`docs/copilot-agent.md`).

## Waiting on Lauren

None.

## In progress

- At work: Lauren is trying set times in v10, lists unchanged: plan the day each morning, log status midday and evening. Next: when Lauren is ready, they say how it went.
- v11 (one PR, branch and worktree `v11`; steps OK'd by Lauren 2026-12-29). Steps 1 to 5 done (Lauren is seeing in use whether the pin icon costs the title too much space; the reminder worked in Lauren's try 2026-12-29); on step 6, qa-peer's findings are fixed and it is rechecking them:
  1. Rename My Day to Focus in the app and docs. Morning: flagged emails, then Focus. Midday and evening: only log where you are. Inbox is sorted in the weekly review. No Copilot-drafted logs for now. Check: sidebar says Focus; the morning review has two steps.
  2. Task pane order: title and steps, Focus button, List, Due date (and reminder), Repeat, Follow-ups, Notes, Created and Delete. A **Log** button puts "<date>: stopped at . Next: ." at the top of Notes. Check: click Log and type.
  3. Pin a task: it stays in the pane while you change lists; opening another task shows a "Back to pinned" link. Check: pin one, visit two lists, open another task, go back.
  4. Planned in groups: Overdue, This Week, Next Week, Rest of This Month, Later. Check: each due date sits in the right group.
  5. Reminders: a date and time on a task, shown as an Edge notification and a banner in the app; missed ones show when the app wakes. Repeating tasks keep the time, so midday and evening logging can remind you. Check: set one for two minutes from now and switch windows.
  6. A fresh qa-peer checks it all, then Lauren merges and copies `tasks.html` to work.

## Ready

- Keep a half-typed step with its task: today the text stays in **+ Add step** when another task opens, so Enter would add it to the wrong task. Older than v11.

## Done

- 2026-12-28: v10 trial feedback (Lauren): too much to keep organized; tasks are at different levels, and the worry is forgetting to log something or where things are. Lauren chose set times to plan and log over changing the app. PR #13 (one row per thing, new Copilot prompt) closed unmerged; branch `one-row-per-thing` kept for reference.
- 2026-12-18: v10 merged (PR #12, 82c1d2f, Lauren): follow-ups sit under their task with "Done, again in a week" and move with it; no manual hours; backups only in the local folder, 7 days; long steps wrap; `docs/reviews.md` driven by app views. qa-peer passed all five steps; its one fix (follow-ups move with their task) passed a re-check. Renaming follow-ups left out until use shows a need. Branch and worktree deleted.
- 2026-12-18: Friction review (report only). Lauren chose: follow-ups nested under their task, no manual hours, backups only in the local folder, app views drive the reviews (now v10, above). Cut: Alt+Up / Alt+Down focus after a click, the two PR #6 nits, the "always `.\backups`" decision (replaced by v10 step 3).

- 2026-12-18: v9 merged (PR #11, Lauren): follow-ups go in their task's own list; drag tasks (or Alt+Up / Alt+Down) to reorder in a list or My Day, one shared order. qa-peer passed; its fix made. Branch and worktree deleted.
- 2026-12-18: v8 merged (PR #10, ab94f74, Lauren): My Day keeps tasks until removed or done; `(~3h)` estimates with hours totals; Copy for Copilot (Lauren: the output "is good"); Follow up button (due in a week, same tags, listed under its task with the next date on its row, removed with it); `docs/reviews.md` for the morning and weekly reviews. qa-peer passed each round; its fixes made. Branch and worktree deleted.
- 2026-12-17: Tried at work: the agent and both jobs (a meeting's Teams chat plus notes, and `Task:`) worked well. Lauren's real worry is losing context, not missing tasks; the agent stays paste-only.
- 2026-12-17: v7 merged (PR #9): the agent turns scattered meeting notes into tasks, with steps only where needed and a "Not sure" list; pasting into "+ Add a task" adds the tasks with their steps. qa-peer passed; its 2 doc fixes made. Branch and worktree deleted.
- 2026-12-17: v6 merged (PR #8, dfa7648): paste several lines into Add step to make one step per line, and the short "Break it down" agent doc; `docs/copilot-prompts.md` removed. Two qa-peer passes. Branch and worktree deleted.
- 2026-12-16: Planning session done. Main need: breaking fuzzy meeting work into a first step, and a short daily list. Chose Option 2: a "Break it down" Copilot agent plus paste to steps. Habits (Lauren): My Day plus at most 3 from This Week each morning; only Inbox and flags during the day; full scan weekly; a flag means a quick reply, bigger work becomes a task. PR #7 closed unmerged (more than needed; branch `agent-doc` and its worktree kept for reference). Send to Copilot and Review suggestions dropped.
- 2026-12-16: v5 in use at work (Lauren).
- 2026-12-15: v5 merged (PR #6, 3e333df, merged by Lauren): six small qa-peer fixes. Branch and worktree deleted 2026-12-16.
- 2026-12-14: Round 4 merged as v4 (PR #5, b3c8e9c, Lauren: "Yes go ahead"): long titles wrap in the detail pane, drag a task onto a sidebar list to move it, "v4 · 2026-12-14" at the bottom of the sidebar. Copy `tasks.html` to work to get it. qa-peer passed it; the nit 1 fix (393d442) passed a second qa-peer. Nit 2 left as is: a short mouse drag on a row no longer selects it. Branch and worktree deleted.
- 2026-12-13: Round 3 merged (PR #4, 45a283b, Lauren: "looks good. please merge"): due and overdue tasks in My Day (removable for today), editable steps, list reorder, resizable detail pane, tab icon. qa-peer passed each part; the last label tweak (33a4b64) was not re-checked. Branch and worktree deleted.
- 2026-12-12: Moved to a local folder at work with a OneDrive backup folder (Lauren: "smooth enough").
- 2026-12-12: PR #3 merged (15091a4, Lauren: "yes please merge"): tasks.json in a local folder, daily backup to a chosen (OneDrive) folder, 3 days kept, written in the background. Branch and worktree deleted.
- 2026-12-12: PR #2 merged (33641c6, Lauren: "go ahead and merge it"): timestamp-only changes no longer show Load/Keep. Branch and worktree deleted.
- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
